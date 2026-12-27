export type UserRole = "STUDENT" | "ORGANIZATION" | "ADMIN";
export type AuthProvider = "email" | "google";

export interface AuthContext {
  userId: string;
  email: string;
  role: UserRole;
  authProvider: AuthProvider;
  accessToken: string;
}

declare global {
  namespace Express {
    interface Request {
      auth?: AuthContext;
    }
  }
}
