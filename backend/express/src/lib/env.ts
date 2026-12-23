import { z } from "zod";

const optionalNonEmpty = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.string().trim().min(1).optional()
);

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),
  FRONTEND_URL: z.string().trim().min(1).default("http://localhost:5173"),
  GOOGLE_CLIENT_ID: optionalNonEmpty,
  GOOGLE_CLIENT_SECRET: optionalNonEmpty,
  BREVO_API_KEY: optionalNonEmpty,
  BREVO_SENDER_EMAIL: z.string().trim().email().default("siwesconnect@gmail.com"),
  BREVO_SENDER_NAME: z.string().trim().min(1).default("SIWES Connect"),
  OTP_SECRET: optionalNonEmpty,
  OTP_TTL_MINUTES: z.coerce.number().int().positive().default(10),
  OTP_RESEND_COOLDOWN_SECONDS: z.coerce.number().int().nonnegative().default(30),
});

const supabaseEnvSchema = z.object({
  SUPABASE_URL: z.string().trim().url("SUPABASE_URL must be a valid URL"),
  SUPABASE_ANON_KEY: z.string().trim().min(1, "SUPABASE_ANON_KEY is required"),
  SUPABASE_SERVICE_ROLE_KEY: z.string().trim().min(1, "SUPABASE_SERVICE_ROLE_KEY is required"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;
export type SupabaseEnv = z.infer<typeof supabaseEnvSchema>;

function formatEnvIssues(issues: readonly z.ZodIssue[]): string {
  return issues
    .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
    .join("; ");
}

function parseServerEnv(): ServerEnv {
  const result = serverEnvSchema.safeParse(process.env);
  if (!result.success) {
    throw new Error(`Invalid server environment configuration: ${formatEnvIssues(result.error.issues)}`);
  }
  return result.data;
}

export const env: ServerEnv = parseServerEnv();

let cachedSupabaseEnv: SupabaseEnv | null = null;

export function getSupabaseEnv(): SupabaseEnv {
  if (cachedSupabaseEnv) {
    return cachedSupabaseEnv;
  }

  const result = supabaseEnvSchema.safeParse(process.env);
  if (!result.success) {
    throw new Error(
      `Missing or invalid Supabase environment variables: ${formatEnvIssues(result.error.issues)}`
    );
  }

  cachedSupabaseEnv = result.data;
  return cachedSupabaseEnv;
}

export function getAllowedOrigins(): string[] {
  return env.FRONTEND_URL.split(",")
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);
}
