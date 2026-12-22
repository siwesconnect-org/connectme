import type { NextFunction, Request, Response } from "express";
import { getSupabaseAdmin } from "../lib/supabase.js";
import type { AuthProvider, UserRole } from "../types/express.d.js";
import { AppError } from "./errorHandler.js";

function extractBearerToken(authorizationHeader: string | undefined): string {
  if (!authorizationHeader || !authorizationHeader.startsWith("Bearer ")) {
    throw new AppError(401, "UNAUTHORIZED", "Missing or invalid authorization token");
  }

  const token = authorizationHeader.slice("Bearer ".length).trim();
  if (!token) {
    throw new AppError(401, "UNAUTHORIZED", "Missing or invalid authorization token");
  }

  return token;
}

export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  const token = extractBearerToken(req.headers.authorization);
  const supabaseAdmin = getSupabaseAdmin();

  const { data: userData, error: authError } = await supabaseAdmin.auth.getUser(token);
  if (authError || !userData.user) {
    throw new AppError(401, "UNAUTHORIZED", "Invalid or expired authorization token");
  }

  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("id, email, role, auth_provider")
    .eq("id", userData.user.id)
    .maybeSingle();

  if (profileError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load user profile");
  }

  if (!profile) {
    throw new AppError(401, "UNAUTHORIZED", "User profile not found");
  }

  req.auth = {
    userId: profile.id as string,
    email: profile.email as string,
    role: profile.role as UserRole,
    authProvider: profile.auth_provider as AuthProvider,
    accessToken: token,
  };

  next();
}

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.auth) {
      throw new AppError(401, "UNAUTHORIZED", "Authentication required");
    }

    if (!allowedRoles.includes(req.auth.role)) {
      throw new AppError(403, "FORBIDDEN", "You do not have permission to access this resource");
    }

    next();
  };
}
