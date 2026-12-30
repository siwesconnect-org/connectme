const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {};

export const API_BASE_URL = (env.VITE_API_URL ?? 'http://localhost:3000/api').replace(/\/+$/, '');

export class ApiRequestError extends Error {
  code: string;
  status: number;

  constructor(code: string, message: string, status: number) {
    super(message);
    this.name = 'ApiRequestError';
    this.code = code;
    this.status = status;
  }
}

type ApiRequestOptions = {
  method?: string;
  body?: unknown;
};

type ApiErrorBody = {
  error?: {
    code?: string;
    message?: string;
  };
};

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { method = 'GET', body } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  const accessToken = getAccessToken();
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiRequestError(
      'NETWORK',
      'Could not reach the server. Check your connection and try again.',
      0,
    );
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const errorBody = (data ?? {}) as ApiErrorBody;
    const code = errorBody.error?.code ?? 'REQUEST_FAILED';
    const message =
      errorBody.error?.message ??
      (response.status >= 500
        ? 'The server had a problem. Please try again.'
        : 'The request failed. Please try again.');
    throw new ApiRequestError(code, message, response.status);
  }

  return data as T;
}

export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number | null;
};

export type AuthUser = {
  id: string;
  email: string;
  role: 'STUDENT' | 'ORGANIZATION' | 'ADMIN';
  authProvider: 'email' | 'google';
};

export type AuthProfile = {
  profile_completed?: boolean;
  [key: string]: unknown;
} | null;

export type AuthResponse = {
  user: AuthUser;
  session: AuthSession | null;
  profile?: AuthProfile;
  profileCompleted?: boolean;
  verified?: boolean;
  isNewUser?: boolean;
  requiresEmailConfirmation?: boolean;
};

export type StoredAuth = {
  user: AuthUser;
  session: AuthSession;
  profile: AuthProfile;
  profileCompleted: boolean;
};

const SESSION_STORAGE_KEY = 'siwes_connect_session';

export function saveSession(response: AuthResponse): void {
  if (!response.session) return;
  try {
    const profile = response.profile ?? null;
    const profileCompleted =
      response.profileCompleted ??
      Boolean(profile && typeof profile.profile_completed === 'boolean' ? profile.profile_completed : false);
    window.localStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({
        user: response.user,
        session: response.session,
        profile,
        profileCompleted,
      }),
    );
  } catch {
    // Storage can be unavailable in private browsing; ignore.
  }
}

export function getStoredAuth(): StoredAuth | null {
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredAuth>;
    if (!parsed.user || !parsed.session?.accessToken) return null;
    return {
      user: parsed.user,
      session: parsed.session,
      profile: parsed.profile ?? null,
      profileCompleted: parsed.profileCompleted ?? Boolean(parsed.profile?.profile_completed),
    };
  } catch {
    return null;
  }
}

export function getAccessToken(): string | null {
  return getStoredAuth()?.session.accessToken ?? null;
}

/** Updates the stored profile after a profile-completion step. */
export function updateStoredProfile(profile: Record<string, unknown>): void {
  const stored = getStoredAuth();
  if (!stored) return;
  try {
    window.localStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({
        ...stored,
        profile,
        profileCompleted:
          typeof profile.profile_completed === 'boolean'
            ? profile.profile_completed
            : stored.profileCompleted,
      }),
    );
  } catch {
    // Ignore storage errors.
  }
}

export function clearSession(): void {
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore.
  }
}
