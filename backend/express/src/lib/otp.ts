import crypto from "node:crypto";
import { env, getSupabaseEnv } from "./env.js";
import { getSupabaseAdmin } from "./supabase.js";
import { sendVerificationOtpEmail } from "./brevo.js";
import { AppError } from "../middlewares/errorHandler.js";

export type OtpPurpose = "EMAIL_VERIFICATION" | "PASSWORD_RESET";

interface EmailOtpRow {
  id: string;
  user_id: string;
  email: string;
  purpose: OtpPurpose;
  code_hash: string;
  attempts: number;
  expires_at: string;
  consumed_at: string | null;
  created_at: string;
}

const MAX_ATTEMPTS = 5;

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function getPepper(): string {
  return env.OTP_SECRET ?? getSupabaseEnv().SUPABASE_SERVICE_ROLE_KEY;
}

function hashOtp(email: string, purpose: OtpPurpose, code: string): string {
  return crypto
    .createHmac("sha256", getPepper())
    .update(`${purpose}:${normalizeEmail(email)}:${code}`)
    .digest("hex");
}

function generateOtp(): string {
  return String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
}

function hashesMatch(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left, "utf8");
  const rightBuffer = Buffer.from(right, "utf8");
  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }
  return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function cooldownRemainingSeconds(latestCreatedAt: string): number {
  const createdMs = new Date(latestCreatedAt).getTime();
  if (Number.isNaN(createdMs)) return 0;
  const elapsedMs = Date.now() - createdMs;
  const remainingMs = env.OTP_RESEND_COOLDOWN_SECONDS * 1000 - elapsedMs;
  return remainingMs > 0 ? Math.ceil(remainingMs / 1000) : 0;
}

export async function issueEmailOtp(params: {
  userId: string;
  email: string;
  purpose: OtpPurpose;
  greetingName?: string;
}): Promise<void> {
  const supabaseAdmin = getSupabaseAdmin();
  const email = normalizeEmail(params.email);

  const { data: latest, error: latestError } = await supabaseAdmin
    .from("email_otps")
    .select("created_at")
    .eq("email", email)
    .eq("purpose", params.purpose)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (latestError) {
    throw new AppError(500, "OTP_FAILED", "Could not prepare a verification code");
  }

  if (latest?.created_at) {
    const waitSeconds = cooldownRemainingSeconds(String(latest.created_at));
    if (waitSeconds > 0) {
      throw new AppError(
        429,
        "OTP_RATE_LIMITED",
        `Please wait ${waitSeconds} seconds before requesting a new code.`
      );
    }
  }

  // Invalidate any previous unused codes for this email and purpose.
  const { error: invalidateError } = await supabaseAdmin
    .from("email_otps")
    .update({ consumed_at: new Date().toISOString() })
    .eq("email", email)
    .eq("purpose", params.purpose)
    .is("consumed_at", null);

  if (invalidateError) {
    throw new AppError(500, "OTP_FAILED", "Could not prepare a verification code");
  }

  const code = generateOtp();
  const expiresAt = new Date(Date.now() + env.OTP_TTL_MINUTES * 60_000).toISOString();

  const { data: inserted, error: insertError } = await supabaseAdmin
    .from("email_otps")
    .insert({
      user_id: params.userId,
      email,
      purpose: params.purpose,
      code_hash: hashOtp(email, params.purpose, code),
      expires_at: expiresAt,
    })
    .select("id")
    .single();

  if (insertError || !inserted) {
    throw new AppError(500, "OTP_FAILED", "Could not create a verification code");
  }

  try {
    await sendVerificationOtpEmail({
      to: email,
      code,
      expiresInMinutes: env.OTP_TTL_MINUTES,
      greetingName: params.greetingName,
      purpose: params.purpose,
    });
  } catch (error) {
    // Remove the unsent code so the user can try again immediately.
    try {
      await supabaseAdmin.from("email_otps").delete().eq("id", inserted.id);
    } catch {
      // Ignore cleanup errors.
    }
    throw error;
  }
}

export async function verifyEmailOtp(params: {
  email: string;
  purpose: OtpPurpose;
  code: string;
}): Promise<{ userId: string; email: string; otpId: string }> {
  const supabaseAdmin = getSupabaseAdmin();
  const email = normalizeEmail(params.email);
  const code = params.code.trim();

  if (!/^\d{6}$/.test(code)) {
    throw new AppError(400, "INVALID_CODE", "That code does not match. Check the code and try again.");
  }

  const { data: record, error: fetchError } = await supabaseAdmin
    .from("email_otps")
    .select("*")
    .eq("email", email)
    .eq("purpose", params.purpose)
    .is("consumed_at", null)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (fetchError) {
    throw new AppError(500, "OTP_FAILED", "Could not verify the code");
  }

  if (!record) {
    throw new AppError(400, "INVALID_CODE", "That code does not match. Check the code and try again.");
  }

  const row = record as EmailOtpRow;

  if (new Date(row.expires_at).getTime() < Date.now()) {
    throw new AppError(400, "CODE_EXPIRED", "This code has expired. Request a new code and try again.");
  }

  if (row.attempts >= MAX_ATTEMPTS) {
    throw new AppError(
      429,
      "TOO_MANY_ATTEMPTS",
      "Too many failed attempts. Request a new code and try again."
    );
  }

  const candidateHash = hashOtp(email, params.purpose, code);
  if (!hashesMatch(candidateHash, row.code_hash)) {
    await supabaseAdmin
      .from("email_otps")
      .update({ attempts: row.attempts + 1 })
      .eq("id", row.id);
    throw new AppError(400, "INVALID_CODE", "That code does not match. Check the code and try again.");
  }

  return { userId: row.user_id, email: row.email, otpId: row.id };
}

export async function markEmailOtpConsumed(otpId: string): Promise<void> {
  const { error } = await getSupabaseAdmin()
    .from("email_otps")
    .update({ consumed_at: new Date().toISOString() })
    .eq("id", otpId);

  if (error) {
    throw new AppError(500, "OTP_FAILED", "Could not verify the code");
  }
}

export async function consumeEmailOtp(params: {
  email: string;
  purpose: OtpPurpose;
  code: string;
}): Promise<{ userId: string; email: string }> {
  const verified = await verifyEmailOtp(params);
  await markEmailOtpConsumed(verified.otpId);
  return { userId: verified.userId, email: verified.email };
}
