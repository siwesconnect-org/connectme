/**
 * Frontend-only adapter for organization authentication requests.
 *
 * Nothing in this file contacts a server. Each function resolves after a short
 * delay so the UI can show real loading states. Replace these functions with
 * real API calls when the backend is connected; the pages do not need to change.
 */

export const SUPPORT_EMAIL = 'siwesconnect@gmail.com';

const REQUEST_DELAY_MS = 800;
const CODE_PATTERN = /^\d{6}$/;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export class AuthRequestError extends Error {
  code: 'NETWORK' | 'INVALID_CODE';

  constructor(code: 'NETWORK' | 'INVALID_CODE', message: string) {
    super(message);
    this.name = 'AuthRequestError';
    this.code = code;
  }
}

/** Requests password-reset instructions for an organization email address. */
export async function requestPasswordReset(_email: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
}

/** Requests a new password-reset message. */
export async function resendResetRequest(_email: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
}

/** Verifies the six-digit organization email code. */
export async function verifyOrganizationEmail(code: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
  if (!CODE_PATTERN.test(code)) {
    throw new AuthRequestError('INVALID_CODE', 'That code does not match. Check the code and try again.');
  }
}

/** Requests a new six-digit verification code. */
export async function resendVerificationCode(_email: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
}

/** Registers a new organization account. */
export async function registerOrganization(_input: {
  organizationName: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  address: string;
  password: string;
}): Promise<void> {
  await wait(REQUEST_DELAY_MS);
}

/** Signs an organization into the portal. */
export async function signInOrganization(_email: string, _password: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
}

/** Masks an email address for display, e.g. st***@company.com. */
export function maskEmail(email: string): string {
  const trimmed = email.trim();
  const at = trimmed.indexOf('@');
  if (at <= 0) return trimmed;
  const local = trimmed.slice(0, at);
  const domain = trimmed.slice(at);
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}***${domain}`;
}
