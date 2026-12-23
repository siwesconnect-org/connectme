import { createPublicClient, getSupabaseAdmin } from "../lib/supabase.js";
import { AppError } from "../middlewares/errorHandler.js";
import type { AuthContext, AuthProvider, UserRole } from "../types/express.d.js";
import type {
  StudentLoginInput,
  StudentProfileUpdateInput,
  StudentRegisterInput,
} from "./auth.schemas.js";

interface ProfileRow {
  id: string;
  email: string;
  role: UserRole;
  auth_provider: AuthProvider;
}

interface StudentProfileRow {
  user_id: string;
  full_name: string;
  phone_number: string | null;
  institution: string | null;
  department: string | null;
  academic_level: string | null;
  area_of_study: string | null;
  preferred_location: string | null;
  areas_of_interest: string[];
  profile_completed: boolean;
  created_at: string;
  updated_at: string;
}

function hasNonEmptyText(value: string | null | undefined): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

function isDuplicateEmailError(message: string, code?: string): boolean {
  const normalized = message.toLowerCase();
  return (
    code === "user_already_exists" ||
    normalized.includes("already registered") ||
    normalized.includes("already exists")
  );
}

function formatUser(profile: ProfileRow) {
  return {
    id: profile.id,
    email: profile.email,
    role: profile.role,
    authProvider: profile.auth_provider,
  };
}

export async function registerStudent(input: StudentRegisterInput) {
  const publicClient = createPublicClient();
  const supabaseAdmin = getSupabaseAdmin();

  const { data, error } = await publicClient.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        full_name: input.full_name,
      },
    },
  });

  if (error) {
    if (isDuplicateEmailError(error.message, error.code)) {
      throw new AppError(409, "EMAIL_ALREADY_EXISTS", "An account with this email already exists");
    }
    throw new AppError(error.status ?? 400, "REGISTRATION_FAILED", error.message);
  }

  if (!data.user) {
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to create user account");
  }

  // Supabase returns an empty identities array when anti-enumeration / email confirmation hides duplicates.
  if (Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    throw new AppError(409, "EMAIL_ALREADY_EXISTS", "An account with this email already exists");
  }

  const userId = data.user.id;

  const { data: studentProfile, error: updateError } = await supabaseAdmin
    .from("student_profiles")
    .update({
      full_name: input.full_name,
      phone_number: input.phone_number,
      institution: input.institution,
      department: input.department,
      academic_level: input.academic_level,
      area_of_study: input.area_of_study ?? null,
      preferred_location: input.preferred_location ?? null,
      areas_of_interest: input.areas_of_interest ?? [],
      profile_completed: true,
    })
    .eq("user_id", userId)
    .select("*")
    .single();

  if (updateError || !studentProfile) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to update student_profiles during registration:", updateError);
    }

    try {
      const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(userId);
      if (deleteError && process.env.NODE_ENV !== "production") {
        console.error("Failed to rollback user after student_profiles update error:", deleteError);
      }
    } catch (rollbackError) {
      if (process.env.NODE_ENV !== "production") {
        console.error("Failed to rollback user after student_profiles update error:", rollbackError);
      }
    }
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete student profile setup");
  }

  return {
    user: {
      id: userId,
      email: data.user.email ?? input.email,
      role: "STUDENT" as const,
      authProvider: "email" as const,
    },
    profile: studentProfile as StudentProfileRow,
    session: data.session
      ? {
          accessToken: data.session.access_token,
          refreshToken: data.session.refresh_token,
          expiresAt: data.session.expires_at ?? null,
        }
      : null,
    requiresEmailConfirmation: !data.session,
  };
}

export async function loginStudent(input: StudentLoginInput) {
  const publicClient = createPublicClient();
  const supabaseAdmin = getSupabaseAdmin();

  const { data, error } = await publicClient.auth.signInWithPassword({
    email: input.email,
    password: input.password,
  });

  if (error) {
    if (
      error.code === "email_not_confirmed" ||
      error.message.toLowerCase().includes("email not confirmed")
    ) {
      throw new AppError(
        403,
        "EMAIL_NOT_CONFIRMED",
        "Please confirm your email address before logging in"
      );
    }
    throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");
  }

  if (!data.user || !data.session) {
    throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");
  }

  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("id, email, role, auth_provider")
    .eq("id", data.user.id)
    .maybeSingle();

  if (profileError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load user profile");
  }

  if (!profile) {
    throw new AppError(401, "UNAUTHORIZED", "User profile not found");
  }

  if (profile.role !== "STUDENT") {
    throw new AppError(403, "FORBIDDEN", "This login endpoint is restricted to student accounts");
  }

  const { data: studentProfile, error: studentError } = await supabaseAdmin
    .from("student_profiles")
    .select("*")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (studentError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load student profile");
  }

  return {
    user: formatUser(profile as ProfileRow),
    profile: (studentProfile as StudentProfileRow | null) ?? null,
    session: {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: data.session.expires_at ?? null,
    },
  };
}

export async function logoutStudent(accessToken: string): Promise<void> {
  try {
    const { error } = await getSupabaseAdmin().auth.admin.signOut(accessToken, "local");
    if (error) {
      console.warn("Supabase signOut warning:", error.message);
    }
  } catch (err) {
    console.warn("Supabase signOut error:", err);
  }
}

export async function getCurrentUser(auth: AuthContext) {
  const supabaseAdmin = getSupabaseAdmin();

  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("id, email, role, auth_provider")
    .eq("id", auth.userId)
    .maybeSingle();

  if (profileError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load user profile");
  }

  if (!profile) {
    throw new AppError(404, "PROFILE_NOT_FOUND", "User profile not found");
  }

  let studentProfile: StudentProfileRow | null = null;
  if (profile.role === "STUDENT") {
    const { data, error } = await supabaseAdmin
      .from("student_profiles")
      .select("*")
      .eq("user_id", auth.userId)
      .maybeSingle();

    if (error) {
      throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load student profile");
    }
    studentProfile = (data as StudentProfileRow | null) ?? null;
  }

  return {
    user: formatUser(profile as ProfileRow),
    profile: studentProfile,
  };
}

export async function updateStudentProfile(userId: string, input: StudentProfileUpdateInput) {
  const supabaseAdmin = getSupabaseAdmin();

  const { data: existingProfile, error: fetchError } = await supabaseAdmin
    .from("student_profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (fetchError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load student profile");
  }

  if (!existingProfile) {
    throw new AppError(404, "PROFILE_NOT_FOUND", "Student profile not found");
  }

  const current = existingProfile as StudentProfileRow;
  const mergedFullName = input.full_name ?? current.full_name;
  const mergedInstitution = input.institution ?? current.institution;
  const mergedDepartment = input.department ?? current.department;
  const mergedAcademicLevel = input.academic_level ?? current.academic_level;

  const profileCompleted =
    hasNonEmptyText(mergedFullName) &&
    hasNonEmptyText(mergedInstitution) &&
    hasNonEmptyText(mergedDepartment) &&
    hasNonEmptyText(mergedAcademicLevel);

  const updatePayload: Record<string, unknown> = {
    profile_completed: profileCompleted,
  };

  if (input.full_name !== undefined) updatePayload.full_name = input.full_name;
  if (input.phone_number !== undefined) updatePayload.phone_number = input.phone_number;
  if (input.institution !== undefined) updatePayload.institution = input.institution;
  if (input.department !== undefined) updatePayload.department = input.department;
  if (input.academic_level !== undefined) updatePayload.academic_level = input.academic_level;
  if (input.area_of_study !== undefined) updatePayload.area_of_study = input.area_of_study;
  if (input.preferred_location !== undefined) {
    updatePayload.preferred_location = input.preferred_location;
  }
  if (input.areas_of_interest !== undefined) {
    updatePayload.areas_of_interest = input.areas_of_interest;
  }

  const { data: updatedProfile, error: updateError } = await supabaseAdmin
    .from("student_profiles")
    .update(updatePayload)
    .eq("user_id", userId)
    .select("*")
    .single();

  if (updateError || !updatedProfile) {
    throw new AppError(500, "PROFILE_UPDATE_FAILED", "Failed to update student profile");
  }

  return updatedProfile as StudentProfileRow;
}
