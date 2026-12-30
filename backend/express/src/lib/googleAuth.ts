import { createPublicClient, getSupabaseAdmin } from "./supabase.js";
import type { SessionPayload } from "./supabase.js";
import { AppError } from "../middlewares/errorHandler.js";
import type { AuthProvider, UserRole } from "../types/express.d.js";

export type GoogleAuthMode = "register" | "login";
export type GoogleAccountRole = "STUDENT" | "ORGANIZATION";

export interface ProfileRow {
  id: string;
  email: string;
  role: UserRole;
  auth_provider: AuthProvider;
}

export interface VerifiedGoogleUser {
  id: string;
  email: string;
  name: string;
  session: SessionPayload;
}

/** Reads the email from the Google ID token only for a pre-check lookup. Never trusted alone. */
export function readGoogleEmailHint(credential: string): string | null {
  try {
    const payload = credential.split(".")[1];
    if (!payload) return null;
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), "=");
    const data = JSON.parse(Buffer.from(padded, "base64").toString("utf8")) as {
      email?: string;
    };
    return typeof data.email === "string" ? data.email.trim().toLowerCase() : null;
  } catch {
    return null;
  }
}

function readGoogleName(userMetadata: Record<string, unknown> | undefined): string {
  const fullName = userMetadata?.full_name;
  if (typeof fullName === "string" && fullName.trim()) return fullName.trim();
  const name = userMetadata?.name;
  if (typeof name === "string" && name.trim()) return name.trim();
  return "";
}

function mapGoogleAuthError(message: string): AppError {
  const normalized = message.toLowerCase();
  if (
    normalized.includes("provider is not enabled") ||
    normalized.includes("unsupported provider") ||
    normalized.includes("not enabled") ||
    normalized.includes("client id")
  ) {
    return new AppError(
      503,
      "GOOGLE_AUTH_NOT_CONFIGURED",
      "Google sign-in is not set up yet. Please contact support."
    );
  }
  return new AppError(
    401,
    "GOOGLE_AUTH_FAILED",
    "Could not sign you in with Google. Please try again."
  );
}

/** Verifies a Google ID token with Supabase and returns the Supabase user and session. */
export async function verifyGoogleCredential(credential: string): Promise<VerifiedGoogleUser> {
  const publicClient = createPublicClient();
  const { data, error } = await publicClient.auth.signInWithIdToken({
    provider: "google",
    token: credential,
  });

  if (error) {
    throw mapGoogleAuthError(error.message);
  }

  if (!data.user || !data.session) {
    throw new AppError(401, "GOOGLE_AUTH_FAILED", "Could not sign you in with Google. Please try again.");
  }

  const email = (data.user.email ?? "").trim().toLowerCase();
  if (!email) {
    throw new AppError(
      400,
      "GOOGLE_EMAIL_MISSING",
      "Your Google account did not share an email address. Please try another account."
    );
  }

  return {
    id: data.user.id,
    email,
    name: readGoogleName(data.user.user_metadata as Record<string, unknown> | undefined),
    session: {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: data.session.expires_at ?? null,
    },
  };
}

export async function findProfileByEmail(email: string): Promise<ProfileRow | null> {
  const { data, error } = await getSupabaseAdmin()
    .from("profiles")
    .select("id, email, role, auth_provider")
    .eq("email", email)
    .maybeSingle();

  if (error) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load user profile");
  }
  return (data as ProfileRow | null) ?? null;
}

export async function findProfileById(userId: string): Promise<ProfileRow | null> {
  const { data, error } = await getSupabaseAdmin()
    .from("profiles")
    .select("id, email, role, auth_provider")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load user profile");
  }
  return (data as ProfileRow | null) ?? null;
}

export function formatAuthUser(profile: ProfileRow) {
  return {
    id: profile.id,
    email: profile.email,
    role: profile.role,
    authProvider: profile.auth_provider,
  };
}

export const DUPLICATE_EMAIL_MESSAGE =
  "This email has been used by a different user, but if you were trying to sign in, Please use the sign in screen instead.";

/**
 * Checks a decoded (not yet verified) Google email against existing accounts.
 * This prevents creating a stray Supabase user when a Google login has no account,
 * or when a registration conflicts with an existing account.
 */
export async function precheckGoogleAccount(params: {
  credential: string;
  role: GoogleAccountRole;
  mode: GoogleAuthMode;
}): Promise<{ hintEmail: string | null; existing: ProfileRow | null }> {
  const hintEmail = readGoogleEmailHint(params.credential);
  if (!hintEmail) {
    return { hintEmail: null, existing: null };
  }

  const existing = await findProfileByEmail(hintEmail);
  if (!existing) {
    if (params.mode === "login") {
      throw new AppError(
        404,
        "ACCOUNT_NOT_FOUND",
        params.role === "STUDENT"
          ? "No student account found for this email. Please use the registration screen."
          : "No organization account found for this email. Please use the registration screen"
      );
    }
    return { hintEmail, existing: null };
  }

  assertExistingAccountCanUseGoogle(existing, params.role, params.mode);
  return { hintEmail, existing };
}

export function assertExistingAccountCanUseGoogle(
  existing: ProfileRow,
  role: GoogleAccountRole,
  mode: GoogleAuthMode
): void {
  if (existing.role !== role) {
    if (mode === "register") {
      throw new AppError(409, "EMAIL_ALREADY_EXISTS", DUPLICATE_EMAIL_MESSAGE);
    }
    const otherRole = role === "STUDENT" ? "organization" : "student";
    throw new AppError(
      403,
      "WRONG_PORTAL",
      `This email belongs to an ${otherRole} account. Sign in from the ${otherRole} sign in page.`
    );
  }

  // The registration screen only creates new accounts. Existing accounts must
  // use the sign in screen, whether they registered with email or Google.
  if (mode === "register") {
    throw new AppError(
      409,
      "ACCOUNT_ALREADY_EXISTS",
      "This email has been used by another user, but If you were trying to sign in, Please use the sign in screen instead."
    );
  }

  // Accounts registered with email and password can also sign in with Google
  // when the Google email matches the registered email. Accounts registered
  // with Google keep auth_provider "google" and cannot use password login.
}
