import crypto from "node:crypto";
import type { Request, Response } from "express";
import { getAllowedOrigins } from "./env.js";
import { AppError } from "../middlewares/errorHandler.js";
import { authenticateStudentWithGoogle } from "../students/auth.service.js";
import { authenticateOrganizationWithGoogle } from "../organizations/auth.service.js";

type GoogleRole = "STUDENT" | "ORGANIZATION";
type GoogleMode = "login" | "register";

interface PendingGoogleState {
  state: string;
  role: GoogleRole;
  mode: GoogleMode;
  redirectUri: string;
  exp: number;
}

const STATE_COOKIE = "siwes_google_oauth_state";
const STATE_TTL_MS = 10 * 60 * 1000;
const GOOGLE_AUTH_ENDPOINT = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token";
const GOOGLE_NOT_CONFIGURED_MESSAGE = "Google sign-in is not set up yet. Please contact support.";
const GENERIC_GOOGLE_ERROR = "Could not sign you in with Google. Please try again.";

function getGoogleCredentials(): { clientId: string; clientSecret: string } | null {
  const clientId = (process.env.GOOGLE_CLIENT_ID ?? "").trim();
  const clientSecret = (process.env.GOOGLE_CLIENT_SECRET ?? "").trim();
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}

function getFrontendBaseUrl(): string {
  return getAllowedOrigins()[0] ?? "http://localhost:5173";
}

function rolePath(role: GoogleRole): string {
  return role === "STUDENT" ? "student" : "organization";
}

function redirectWithError(
  res: Response,
  role: GoogleRole,
  mode: GoogleMode,
  message: string,
  code?: string
): void {
  const page = mode === "login" ? "login" : "register";
  const params = new URLSearchParams({ googleError: message });
  if (code) params.set("googleErrorCode", code);
  const url = `${getFrontendBaseUrl()}/${rolePath(role)}/${page}?${params.toString()}`;
  res.redirect(302, url);
}

function signState(payload: PendingGoogleState, secret: string): string {
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${signature}`;
}

function verifyState(value: string | undefined, secret: string): PendingGoogleState | null {
  if (!value) return null;
  const [body, signature] = value.split(".");
  if (!body || !signature) return null;

  const expected = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  const providedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (
    providedBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(providedBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as PendingGoogleState;
    if (!payload || typeof payload.state !== "string" || typeof payload.redirectUri !== "string") {
      return null;
    }
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function readCookie(req: Request, name: string): string | undefined {
  const header = req.headers.cookie;
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const index = part.indexOf("=");
    if (index === -1) continue;
    const key = part.slice(0, index).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(index + 1).trim());
    }
  }
  return undefined;
}

function buildCallbackUri(req: Request): string {
  return `${req.protocol}://${req.get("host")}/api/auth/google/callback`;
}

function parseRole(value: unknown): GoogleRole | null {
  const normalized = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (normalized === "student") return "STUDENT";
  if (normalized === "organization") return "ORGANIZATION";
  return null;
}

function parseMode(value: unknown): GoogleMode | null {
  const normalized = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (normalized === "login") return "login";
  if (normalized === "register") return "register";
  return null;
}

/** Redirects the browser to Google's account screen for a full-page sign-in flow. */
export function startGoogleAuthController(req: Request, res: Response): void {
  const role = parseRole(req.query.role);
  const mode = parseMode(req.query.mode);

  if (!role || !mode) {
    res.status(400).json({
      error: { code: "VALIDATION_ERROR", message: "role must be student or organization and mode must be login or register" },
    });
    return;
  }

  const credentials = getGoogleCredentials();
  if (!credentials) {
    redirectWithError(res, role, mode, GOOGLE_NOT_CONFIGURED_MESSAGE);
    return;
  }

  const redirectUri = buildCallbackUri(req);
  const state = crypto.randomBytes(24).toString("hex");
  const pending: PendingGoogleState = {
    state,
    role,
    mode,
    redirectUri,
    exp: Date.now() + STATE_TTL_MS,
  };

  const secure = req.secure ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${STATE_COOKIE}=${encodeURIComponent(signState(pending, credentials.clientSecret))}; Path=/api/auth/google; HttpOnly; SameSite=Lax; Max-Age=600${secure}`
  );

  const authorizeUrl = new URL(GOOGLE_AUTH_ENDPOINT);
  authorizeUrl.searchParams.set("client_id", credentials.clientId);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("response_type", "code");
  authorizeUrl.searchParams.set("scope", "openid email profile");
  authorizeUrl.searchParams.set("state", state);
  authorizeUrl.searchParams.set("prompt", "select_account");
  authorizeUrl.searchParams.set("access_type", "online");

  res.redirect(302, authorizeUrl.toString());
}

function encodeResult(value: unknown): string {
  return Buffer.from(JSON.stringify(value), "utf8").toString("base64url");
}

/** Handles Google's redirect back, exchanges the code, and returns the user to the app. */
export async function googleAuthCallbackController(req: Request, res: Response): Promise<void> {
  const rawState = readCookie(req, STATE_COOKIE);
  res.setHeader(
    "Set-Cookie",
    `${STATE_COOKIE}=; Path=/api/auth/google; HttpOnly; SameSite=Lax; Max-Age=0${req.secure ? "; Secure" : ""}`
  );

  const credentials = getGoogleCredentials();
  const pending = credentials ? verifyState(rawState, credentials.clientSecret) : null;

  if (!credentials) {
    redirectWithError(res, "STUDENT", "login", GOOGLE_NOT_CONFIGURED_MESSAGE);
    return;
  }

  if (!pending || req.query.state !== pending.state) {
    redirectWithError(
      res,
      pending?.role ?? "STUDENT",
      pending?.mode ?? "login",
      "Your Google sign-in link has expired. Please try again."
    );
    return;
  }

  const oauthError = typeof req.query.error === "string" ? req.query.error : null;
  const code = typeof req.query.code === "string" ? req.query.code : null;
  if (oauthError || !code) {
    redirectWithError(
      res,
      pending.role,
      pending.mode,
      oauthError === "access_denied" ? "Google sign-in was cancelled." : GENERIC_GOOGLE_ERROR
    );
    return;
  }

  try {
    const tokenResponse = await fetch(GOOGLE_TOKEN_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: credentials.clientId,
        client_secret: credentials.clientSecret,
        redirect_uri: pending.redirectUri,
        grant_type: "authorization_code",
      }).toString(),
    });

    const tokenData = (await tokenResponse.json().catch(() => null)) as
      | { id_token?: string; error?: string; error_description?: string }
      | null;

    if (!tokenResponse.ok || !tokenData?.id_token) {
      if (process.env.NODE_ENV !== "production") {
        console.error("Google token exchange failed:", tokenData);
      }
      throw new AppError(401, "GOOGLE_AUTH_FAILED", GENERIC_GOOGLE_ERROR);
    }

    const result =
      pending.role === "STUDENT"
        ? await authenticateStudentWithGoogle({ credential: tokenData.id_token, mode: pending.mode })
        : await authenticateOrganizationWithGoogle({ credential: tokenData.id_token, mode: pending.mode });

    const url = `${getFrontendBaseUrl()}/auth/google/callback#result=${encodeResult(result)}`;
    res.redirect(302, url);
  } catch (error) {
    if (!(error instanceof AppError) && process.env.NODE_ENV !== "production") {
      console.error("Google sign-in callback failed:", error);
    }
    const message = error instanceof AppError ? error.message : GENERIC_GOOGLE_ERROR;
    const code = error instanceof AppError ? error.code : undefined;
    redirectWithError(res, pending.role, pending.mode, message, code);
  }
}
