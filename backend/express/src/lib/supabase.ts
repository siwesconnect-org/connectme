import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseEnv } from "./env.js";

const serverAuthOptions = {
  autoRefreshToken: false,
  persistSession: false,
  detectSessionInUrl: false,
} as const;

let cachedAdminClient: SupabaseClient | null = null;

export function createPublicClient(): SupabaseClient {
  const { SUPABASE_URL, SUPABASE_ANON_KEY } = getSupabaseEnv();
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: serverAuthOptions,
  });
}

export function createUserClient(accessToken: string): SupabaseClient {
  const { SUPABASE_URL, SUPABASE_ANON_KEY } = getSupabaseEnv();
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: serverAuthOptions,
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });
}

export function getSupabaseAdmin(): SupabaseClient {
  if (!cachedAdminClient) {
    const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = getSupabaseEnv();
    cachedAdminClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: serverAuthOptions,
    });
  }
  return cachedAdminClient;
}

export interface SessionPayload {
  accessToken: string;
  refreshToken: string;
  expiresAt: number | null;
}

/**
 * Creates a Supabase session for an email that has just proven ownership
 * (for example with an email OTP). Uses a one-time magic-link token internally.
 */
export async function createSessionForVerifiedEmail(email: string): Promise<SessionPayload> {
  const supabaseAdmin = getSupabaseAdmin();
  const { data: linkData, error: linkError } = await supabaseAdmin.auth.admin.generateLink({
    type: "magiclink",
    email,
  });

  const tokenHash = linkData?.properties?.hashed_token;
  if (linkError || !tokenHash) {
    throw new Error(linkError?.message ?? "Could not create a login session");
  }

  const publicClient = createPublicClient();
  const { data: verifyData, error: verifyError } = await publicClient.auth.verifyOtp({
    type: "magiclink",
    token_hash: tokenHash,
  });

  if (verifyError || !verifyData.session) {
    throw new Error(verifyError?.message ?? "Could not create a login session");
  }

  return {
    accessToken: verifyData.session.access_token,
    refreshToken: verifyData.session.refresh_token,
    expiresAt: verifyData.session.expires_at ?? null,
  };
}
