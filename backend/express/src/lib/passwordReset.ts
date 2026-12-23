import { getSupabaseAdmin } from "./supabase.js";
import {
  issueEmailOtp,
  markEmailOtpConsumed,
  verifyEmailOtp,
} from "./otp.js";
import { AppError } from "../middlewares/errorHandler.js";

export type PasswordResetRole = "STUDENT" | "ORGANIZATION";

interface RoleProfileRow {
  id: string;
  email: string;
  role: string;
  auth_provider: string;
}

const INVALID_CODE_MESSAGE = "That code does not match. Check the code and try again.";

async function findProfileByEmail(email: string): Promise<RoleProfileRow | null> {
  const { data, error } = await getSupabaseAdmin()
    .from("profiles")
    .select("id, email, role, auth_provider")
    .eq("email", email)
    .maybeSingle();

  if (error) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load user profile");
  }

  return (data as RoleProfileRow | null) ?? null;
}

async function findProfileById(userId: string): Promise<RoleProfileRow | null> {
  const { data, error } = await getSupabaseAdmin()
    .from("profiles")
    .select("id, email, role, auth_provider")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load user profile");
  }

  return (data as RoleProfileRow | null) ?? null;
}

async function getGreetingName(userId: string, role: PasswordResetRole): Promise<string | undefined> {
  const supabaseAdmin = getSupabaseAdmin();
  if (role === "STUDENT") {
    const { data } = await supabaseAdmin
      .from("student_profiles")
      .select("full_name")
      .eq("user_id", userId)
      .maybeSingle();
    return (data as { full_name?: string } | null)?.full_name ?? undefined;
  }

  const { data } = await supabaseAdmin
    .from("organization_profiles")
    .select("organization_name")
    .eq("user_id", userId)
    .maybeSingle();
  return (data as { organization_name?: string } | null)?.organization_name ?? undefined;
}

/**
 * Sends a password-reset code only when an account with the matching role exists.
 * The controller returns a generic response either way, so this endpoint does not
 * reveal which email addresses have accounts.
 */
export async function requestPasswordResetOtp(params: {
  email: string;
  role: PasswordResetRole;
}): Promise<void> {
  const email = params.email.trim().toLowerCase();
  const profile = await findProfileByEmail(email);

  if (!profile || profile.role !== params.role) {
    return;
  }

  // Google-registered accounts can only sign in with Google, so they cannot reset a password.
  if (profile.auth_provider === "google") {
    return;
  }

  const greetingName = await getGreetingName(profile.id, params.role);

  await issueEmailOtp({
    userId: profile.id,
    email,
    purpose: "PASSWORD_RESET",
    greetingName,
  });
}

/** Checks a reset code without consuming it. The reset endpoint consumes it. */
export async function verifyPasswordResetCode(params: {
  email: string;
  role: PasswordResetRole;
  code: string;
}): Promise<{ verified: true }> {
  const verified = await verifyEmailOtp({
    email: params.email,
    purpose: "PASSWORD_RESET",
    code: params.code,
  });

  const profile = await findProfileById(verified.userId);
  if (!profile || profile.role !== params.role || profile.auth_provider === "google") {
    throw new AppError(400, "INVALID_CODE", INVALID_CODE_MESSAGE);
  }

  return { verified: true };
}

export async function resetPasswordWithOtp(params: {
  email: string;
  role: PasswordResetRole;
  code: string;
  newPassword: string;
}): Promise<{ reset: true }> {
  const verified = await verifyEmailOtp({
    email: params.email,
    purpose: "PASSWORD_RESET",
    code: params.code,
  });

  const profile = await findProfileById(verified.userId);
  if (!profile || profile.role !== params.role || profile.auth_provider === "google") {
    throw new AppError(400, "INVALID_CODE", INVALID_CODE_MESSAGE);
  }

  const { error } = await getSupabaseAdmin().auth.admin.updateUserById(verified.userId, {
    password: params.newPassword,
  });

  if (error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to update password after OTP verification:", error);
    }
    throw new AppError(500, "PASSWORD_RESET_FAILED", "Could not reset your password. Please try again.");
  }

  await markEmailOtpConsumed(verified.otpId);

  return { reset: true };
}
