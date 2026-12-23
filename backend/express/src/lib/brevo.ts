import { env } from "./env.js";
import { AppError } from "../middlewares/errorHandler.js";

const BREVO_SEND_URL = "https://api.brevo.com/v3/smtp/email";
export const SUPPORT_EMAIL = "siwesconnect@gmail.com";
export const SUPPORT_PHONE = "+2349025968416";

export interface TransactionalEmailInput {
  to: string;
  subject: string;
  htmlContent: string;
  textContent: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type OtpEmailPurpose = "EMAIL_VERIFICATION" | "PASSWORD_RESET";

export type WelcomeRole = "STUDENT" | "ORGANIZATION";

function otpActionText(purpose: OtpEmailPurpose): string {
  return purpose === "PASSWORD_RESET"
    ? "reset your password"
    : "verify your email address";
}

function buildOtpEmailHtml(params: {
  greetingName?: string;
  code: string;
  expiresInMinutes: number;
  purpose: OtpEmailPurpose;
}): string {
  const greeting = params.greetingName ? `Hi ${escapeHtml(params.greetingName)},` : "Hello,";
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#0f172a;">
    <p style="font-size:16px;margin:0 0 12px;">${greeting}</p>
    <p style="font-size:15px;line-height:1.6;margin:0 0 16px;">
      Use the six-digit code below to ${otpActionText(params.purpose)} on SIWES Connect.
    </p>
    <div style="display:inline-block;font-size:30px;font-weight:700;letter-spacing:8px;color:#003366;background:#f1f5f9;border-radius:10px;padding:14px 22px;margin:0 0 16px;">
      ${escapeHtml(params.code)}
    </div>
    <p style="font-size:14px;line-height:1.6;color:#475569;margin:0 0 8px;">
      This code expires in ${params.expiresInMinutes} minutes.
    </p>
    <p style="font-size:14px;line-height:1.6;color:#475569;margin:0;">
      If you did not request this code, you can ignore this email.
    </p>
  </div>`.trim();
}

function buildOtpEmailText(params: {
  greetingName?: string;
  code: string;
  expiresInMinutes: number;
  purpose: OtpEmailPurpose;
}): string {
  const greeting = params.greetingName ? `Hi ${params.greetingName},` : "Hello,";
  const action = otpActionText(params.purpose);
  return [
    greeting,
    "",
    `Use the six-digit code below to ${action} on SIWES Connect:`,
    "",
    params.code,
    "",
    `This code expires in ${params.expiresInMinutes} minutes.`,
    "If you did not request this code, you can ignore this email.",
  ].join("\n");
}

function welcomeBullets(role: WelcomeRole): string[] {
  if (role === "ORGANIZATION") {
    return [
      "Create your organization profile and share your details with students.",
      "Post and manage available SIWES placement opportunities.",
      "Review student applications and track them from one place.",
      "Connect with students looking for placement in your industry.",
    ];
  }
  return [
    "Build your student profile with your institution, department and interests.",
    "Discover SIWES placement opportunities from reviewed organizations.",
    "Apply to vacancies that match your course and preferred location.",
    "Track every application and stay updated as it moves forward.",
  ];
}

function buildWelcomeEmailHtml(params: { name?: string; role: WelcomeRole }): string {
  const greetingName = params.name?.trim();
  const greeting = greetingName ? `Hi ${escapeHtml(greetingName)},` : "Hello,";
  const bullets = welcomeBullets(params.role)
    .map(
      (item) =>
        `<li style="margin:0 0 8px;font-size:15px;line-height:1.55;color:#0f172a;">${escapeHtml(item)}</li>`
    )
    .join("");

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0f172a;">
    <p style="font-size:16px;margin:0 0 12px;">${greeting}</p>
    <h1 style="font-size:22px;line-height:1.3;margin:0 0 12px;color:#003366;">
      Thank you for registering on SIWES Connect
    </h1>
    <p style="font-size:15px;line-height:1.6;margin:0 0 16px;">
      Welcome to SIWES Connect. We are glad to have you with us. Here are some of the things you can do:
    </p>
    <ul style="margin:0 0 18px;padding-left:20px;">${bullets}</ul>
    <p style="font-size:15px;line-height:1.6;margin:0 0 8px;">
      If you need help at any time, contact our support team:
    </p>
    <p style="font-size:15px;line-height:1.6;margin:0 0 4px;">
      Email: <a href="mailto:${SUPPORT_EMAIL}" style="color:#003366;">${SUPPORT_EMAIL}</a>
    </p>
    <p style="font-size:15px;line-height:1.6;margin:0 0 16px;">
      Phone: ${SUPPORT_PHONE}
    </p>
    <p style="font-size:14px;line-height:1.6;color:#475569;margin:0;">
      We wish you a great experience on SIWES Connect.
    </p>
  </div>`.trim();
}

function buildWelcomeEmailText(params: { name?: string; role: WelcomeRole }): string {
  const greetingName = params.name?.trim();
  const greeting = greetingName ? `Hi ${greetingName},` : "Hello,";
  const bullets = welcomeBullets(params.role).map((item) => `- ${item}`);
  return [
    greeting,
    "",
    "Thank you for registering on SIWES Connect.",
    "",
    "Welcome to SIWES Connect. We are glad to have you with us. Here are some of the things you can do:",
    "",
    ...bullets,
    "",
    "If you need help at any time, contact our support team:",
    `Email: ${SUPPORT_EMAIL}`,
    `Phone: ${SUPPORT_PHONE}`,
    "",
    "We wish you a great experience on SIWES Connect.",
  ].join("\n");
}

interface BrevoErrorBody {
  code?: string;
  message?: string;
}

function mapBrevoFailure(status: number, bodyText: string): AppError {
  let brevoCode = "";
  let brevoMessage = "";
  try {
    const parsed = JSON.parse(bodyText) as BrevoErrorBody;
    brevoCode = (parsed.code ?? "").toLowerCase();
    brevoMessage = (parsed.message ?? "").toLowerCase();
  } catch {
    brevoMessage = bodyText.toLowerCase();
  }

  if (status === 401 || status === 403 || brevoCode === "unauthorized" || brevoCode === "missing_authorised_ip") {
    return new AppError(
      503,
      "EMAIL_SERVICE_UNAUTHORIZED",
      "The email service could not be authorised. Please contact support."
    );
  }

  if (
    status === 400 &&
    (brevoMessage.includes("sender") ||
      brevoMessage.includes("from") ||
      brevoMessage.includes("invalid email") ||
      brevoMessage.includes("not valid"))
  ) {
    return new AppError(
      503,
      "EMAIL_SENDER_INVALID",
      "The email could not be sent because the sender is not valid. Please contact support."
    );
  }

  return new AppError(
    502,
    "EMAIL_SEND_FAILED",
    "Could not send the email. Please try again."
  );
}

async function sendBrevoEmail(params: TransactionalEmailInput): Promise<void> {
  const apiKey = env.BREVO_API_KEY;
  if (!apiKey) {
    if (env.NODE_ENV !== "production") {
      console.error("BREVO_API_KEY is missing from the backend environment.");
    }
    throw new AppError(
      500,
      "EMAIL_NOT_CONFIGURED",
      "Email service is not configured. Please contact support."
    );
  }

  const payload = {
    sender: {
      name: env.BREVO_SENDER_NAME,
      email: env.BREVO_SENDER_EMAIL,
    },
    to: [{ email: params.to }],
    subject: params.subject,
    htmlContent: params.htmlContent,
    textContent: params.textContent,
  };

  let response: Response;
  try {
    response = await fetch(BREVO_SEND_URL, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (env.NODE_ENV !== "production") {
      console.error("Brevo request failed:", error);
    }
    throw new AppError(
      502,
      "EMAIL_SERVICE_UNREACHABLE",
      "Could not reach the email service. Please try again."
    );
  }

  if (!response.ok) {
    let details = "";
    try {
      details = await response.text();
    } catch {
      details = "";
    }
    if (env.NODE_ENV !== "production") {
      console.error(`Brevo send failed (${response.status}):`, details.slice(0, 500));
    }
    throw mapBrevoFailure(response.status, details);
  }
}

export async function sendVerificationOtpEmail(params: {
  to: string;
  code: string;
  expiresInMinutes: number;
  greetingName?: string;
  purpose: OtpEmailPurpose;
}): Promise<void> {
  await sendBrevoEmail({
    to: params.to,
    subject:
      params.purpose === "PASSWORD_RESET"
        ? "Your SIWES Connect password reset code"
        : "Your SIWES Connect verification code",
    htmlContent: buildOtpEmailHtml(params),
    textContent: buildOtpEmailText(params),
  });
}

/** Sends the welcome message. Throws when Brevo rejects the request. */
export async function sendWelcomeEmail(params: {
  to: string;
  name?: string;
  role: WelcomeRole;
}): Promise<void> {
  await sendBrevoEmail({
    to: params.to,
    subject: "Welcome to SIWES Connect",
    htmlContent: buildWelcomeEmailHtml({ name: params.name, role: params.role }),
    textContent: buildWelcomeEmailText({ name: params.name, role: params.role }),
  });
}

/**
 * Sends the welcome message without blocking registration.
 * A welcome-email failure is logged for developers but never fails the sign-up.
 */
export async function trySendWelcomeEmail(params: {
  to: string;
  name?: string;
  role: WelcomeRole;
}): Promise<void> {
  try {
    await sendWelcomeEmail(params);
  } catch (error) {
    if (env.NODE_ENV !== "production") {
      console.error("Welcome email could not be sent:", error);
    }
  }
}
