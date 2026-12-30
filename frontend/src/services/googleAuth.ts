import { API_BASE_URL } from './api';

export type GoogleAuthRole = 'student' | 'organization';
export type GoogleAuthMode = 'login' | 'register';

/**
 * Sends the browser to Google in the current tab.
 * Google returns to the backend, which then redirects back to the app callback page.
 */
export function startGoogleAuth(role: GoogleAuthRole, mode: GoogleAuthMode): void {
  const params = new URLSearchParams({ role, mode });
  window.location.assign(`${API_BASE_URL}/auth/google/start?${params.toString()}`);
}

/** Reads the error message the backend adds when a Google sign-in redirect fails. */
export function readGoogleError(): string | null {
  if (typeof window === 'undefined') return null;
  const error = new URLSearchParams(window.location.search).get('googleError');
  return error && error.trim() ? error.trim() : null;
}

/** Reads the error code that comes with a Google sign-in redirect error, if any. */
export function readGoogleErrorCode(): string | null {
  if (typeof window === 'undefined') return null;
  const code = new URLSearchParams(window.location.search).get('googleErrorCode');
  return code && code.trim() ? code.trim() : null;
}
