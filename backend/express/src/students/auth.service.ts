import { createPublicClient, createSessionForVerifiedEmail, getSupabaseAdmin } from "../lib/supabase.js";
import { consumeEmailOtp, issueEmailOtp } from "../lib/otp.js";
import { trySendWelcomeEmail } from "../lib/brevo.js";
import {
  assertExistingAccountCanUseGoogle,
  findProfileByEmail,
  findProfileById,
  formatAuthUser,
  precheckGoogleAccount,
  verifyGoogleCredential,
} from "../lib/googleAuth.js";
import {
  requestPasswordResetOtp,
  resetPasswordWithOtp,
  verifyPasswordResetCode,
} from "../lib/passwordReset.js";
import { AppError } from "../middlewares/errorHandler.js";
import type { AuthContext, AuthProvider, UserRole } from "../types/express.d.js";
import type {
  StudentGoogleAuthInput,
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
    code === "email_exists" ||
    normalized.includes("already been registered") ||
    normalized.includes("already registered") ||
    normalized.includes("already exists")
  );
}

interface ProfileRoleRow {
  id: string;
  email: string;
  role: UserRole;
}

function formatUser(profile: ProfileRow) {
  return {
    id: profile.id,
    email: profile.email,
    role: profile.role,
    authProvider: profile.auth_provider,
  };
}

async function rollbackCreatedUser(userId: string, context: string): Promise<void> {
  try {
    const { error: deleteError } = await getSupabaseAdmin().auth.admin.deleteUser(userId);
    if (deleteError && process.env.NODE_ENV !== "production") {
      console.error(`Failed to rollback user after ${context}:`, deleteError);
    }
  } catch (rollbackError) {
    if (process.env.NODE_ENV !== "production") {
      console.error(`Failed to rollback user after ${context}:`, rollbackError);
    }
  }
}

export async function registerStudent(input: StudentRegisterInput) {
  const supabaseAdmin = getSupabaseAdmin();

  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email: input.email,
    password: input.password,
    email_confirm: false,
    app_metadata: { role: "STUDENT", provider: "email" },
    user_metadata: {
      full_name: input.full_name,
    },
  });

  if (error) {
    if (isDuplicateEmailError(error.message, error.code)) {
      throw new AppError(
        409,
        "EMAIL_ALREADY_EXISTS",
        "This email has been used by a different user, but if you were trying to sign in, Please use the sign in screen instead."
      );
    }
    throw new AppError(error.status ?? 400, "REGISTRATION_FAILED", error.message);
  }

  if (!data.user) {
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to create user account");
  }

  const userId = data.user.id;

  // The database trigger may default new profiles to STUDENT; set the role explicitly.
  const { error: roleError } = await supabaseAdmin
    .from("profiles")
    .update({ role: "STUDENT", auth_provider: "email" })
    .eq("id", userId);

  if (roleError) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to set student role during registration:", roleError);
    }
    await rollbackCreatedUser(userId, "profiles role update error");
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete student account setup");
  }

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
    await rollbackCreatedUser(userId, "student_profiles update error");
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete student profile setup");
  }

  try {
    await issueEmailOtp({
      userId,
      email: input.email,
      purpose: "EMAIL_VERIFICATION",
      greetingName: input.full_name,
    });
  } catch (otpError) {
    await rollbackCreatedUser(userId, "verification email failure");
    throw otpError;
  }

  await trySendWelcomeEmail({
    to: input.email,
    name: input.full_name,
    role: "STUDENT",
  });

  return {
    user: {
      id: userId,
      email: data.user.email ?? input.email,
      role: "STUDENT" as const,
      authProvider: "email" as const,
    },
    profile: studentProfile as StudentProfileRow,
    session: null,
    requiresEmailConfirmation: true,
  };
}

export async function sendStudentVerificationOtp(email: string): Promise<void> {
  const supabaseAdmin = getSupabaseAdmin();
  const normalizedEmail = email.trim().toLowerCase();

  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("id, email, role")
    .eq("email", normalizedEmail)
    .maybeSingle();

  if (profileError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load user profile");
  }

  const roleProfile = profile as ProfileRoleRow | null;
  if (!roleProfile || roleProfile.role !== "STUDENT") {
    throw new AppError(404, "ACCOUNT_NOT_FOUND", "No student account was found for this email");
  }

  const { data: studentProfile } = await supabaseAdmin
    .from("student_profiles")
    .select("full_name")
    .eq("user_id", roleProfile.id)
    .maybeSingle();

  await issueEmailOtp({
    userId: roleProfile.id,
    email: normalizedEmail,
    purpose: "EMAIL_VERIFICATION",
    greetingName: (studentProfile as { full_name?: string } | null)?.full_name,
  });
}

export async function verifyStudentEmailOtp(params: {
  email: string;
  code: string;
}): Promise<{
  verified: true;
  user: ReturnType<typeof formatAuthUser>;
  profile: StudentProfileRow | null;
  session: { accessToken: string; refreshToken: string; expiresAt: number | null };
  profileCompleted: boolean;
}> {
  const { userId, email } = await consumeEmailOtp({
    email: params.email,
    purpose: "EMAIL_VERIFICATION",
    code: params.code,
  });

  const supabaseAdmin = getSupabaseAdmin();
  const { error: confirmError } = await supabaseAdmin.auth.admin.updateUserById(userId, {
    email_confirm: true,
  });

  if (confirmError) {
    throw new AppError(500, "EMAIL_VERIFICATION_FAILED", "Could not verify your email. Please try again.");
  }

  const profile = await findProfileById(userId);
  if (!profile || profile.role !== "STUDENT") {
    throw new AppError(403, "FORBIDDEN", "This verification is not valid for a student account");
  }

  const { data: studentProfile, error: studentError } = await supabaseAdmin
    .from("student_profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (studentError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load student profile");
  }

  let session;
  try {
    session = await createSessionForVerifiedEmail(email);
  } catch (sessionError) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to create session after student email verification:", sessionError);
    }
    throw new AppError(500, "SESSION_FAILED", "Your email was verified, but we could not sign you in. Please log in.");
  }

  const row = (studentProfile as StudentProfileRow | null) ?? null;

  return {
    verified: true,
    user: formatAuthUser(profile),
    profile: row,
    session,
    profileCompleted: row?.profile_completed ?? false,
  };
}

export async function authenticateStudentWithGoogle(input: StudentGoogleAuthInput) {
  const { existing, hintEmail } = await precheckGoogleAccount({
    credential: input.credential,
    role: "STUDENT",
    mode: input.mode,
  });

  const googleUser = await verifyGoogleCredential(input.credential);

  let profile =
    hintEmail === googleUser.email
      ? existing
      : await findProfileByEmail(googleUser.email);

  if (profile) {
    assertExistingAccountCanUseGoogle(profile, "STUDENT", input.mode);

    const supabaseAdmin = getSupabaseAdmin();
    let { data: studentProfile, error: studentError } = await supabaseAdmin
      .from("student_profiles")
      .select("*")
      .eq("user_id", profile.id)
      .maybeSingle();

    if (studentError) {
      throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load student profile");
    }

    if (!studentProfile) {
      const { data: created, error: createError } = await supabaseAdmin
        .from("student_profiles")
        .upsert({
          user_id: profile.id,
          full_name: googleUser.name || googleUser.email.split("@")[0],
          profile_completed: false,
        })
        .select("*")
        .single();

      if (createError || !created) {
        throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load student profile");
      }
      studentProfile = created;
    }

    return {
      user: formatAuthUser(profile),
      profile: studentProfile as StudentProfileRow,
      session: googleUser.session,
      profileCompleted: (studentProfile as StudentProfileRow).profile_completed ?? false,
      isNewUser: false,
    };
  }

  if (input.mode === "login") {
    throw new AppError(
      404,
      "ACCOUNT_NOT_FOUND",
      "No student account found for this email. Please use the registration screen."
    );
  }

  const supabaseAdmin = getSupabaseAdmin();

  // The trigger may default every new auth user to STUDENT. Set the role and provider explicitly.
  const { error: roleError } = await supabaseAdmin
    .from("profiles")
    .update({ role: "STUDENT", auth_provider: "google" })
    .eq("id", googleUser.id);

  if (roleError) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to set student role for Google user:", roleError);
    }
    await rollbackCreatedUser(googleUser.id, "Google student profile role update error");
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete student account setup");
  }

  const fallbackName = googleUser.name || googleUser.email.split("@")[0];
  const { data: studentProfile, error: profileError } = await supabaseAdmin
    .from("student_profiles")
    .upsert({
      user_id: googleUser.id,
      full_name: fallbackName,
      profile_completed: false,
    })
    .select("*")
    .single();

  if (profileError || !studentProfile) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to create student_profiles for Google user:", profileError);
    }
    await rollbackCreatedUser(googleUser.id, "Google student profile create error");
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete student profile setup");
  }

  profile = await findProfileById(googleUser.id);
  if (!profile) {
    await rollbackCreatedUser(googleUser.id, "Google student profile lookup error");
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete student account setup");
  }

  await trySendWelcomeEmail({
    to: googleUser.email,
    name: fallbackName,
    role: "STUDENT",
  });

  return {
    user: formatAuthUser(profile),
    profile: studentProfile as StudentProfileRow,
    session: googleUser.session,
    profileCompleted: false,
    isNewUser: true,
  };
}

export async function sendStudentPasswordResetOtp(email: string): Promise<void> {
  await requestPasswordResetOtp({ email, role: "STUDENT" });
}

export async function verifyStudentPasswordResetCode(params: {
  email: string;
  code: string;
}): Promise<{ verified: true }> {
  return verifyPasswordResetCode({ email: params.email, role: "STUDENT", code: params.code });
}

export async function resetStudentPassword(params: {
  email: string;
  code: string;
  newPassword: string;
}): Promise<{ reset: true }> {
  return resetPasswordWithOtp({
    email: params.email,
    role: "STUDENT",
    code: params.code,
    newPassword: params.newPassword,
  });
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

  if (!data.user.email_confirmed_at) {
    throw new AppError(
      403,
      "EMAIL_NOT_CONFIRMED",
      "Please verify your email address before logging in"
    );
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

  if ((profile as ProfileRow).auth_provider === "google") {
    throw new AppError(
      403,
      "ACCOUNT_USES_GOOGLE",
      "This account was created with Google. Please sign in with Google."
    );
  }

  const { data: studentProfile, error: studentError } = await supabaseAdmin
    .from("student_profiles")
    .select("*")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (studentError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load student profile");
  }

  const row = (studentProfile as StudentProfileRow | null) ?? null;

  return {
    user: formatUser(profile as ProfileRow),
    profile: row,
    session: {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: data.session.expires_at ?? null,
    },
    profileCompleted: row?.profile_completed ?? false,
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

  const mergedPhone = input.phone_number ?? current.phone_number;
  const mergedAreaOfStudy = input.area_of_study ?? current.area_of_study;
  const mergedPreferredLocation = input.preferred_location ?? current.preferred_location;
  const mergedInterests = input.areas_of_interest ?? current.areas_of_interest;

  const profileCompleted =
    hasNonEmptyText(mergedFullName) &&
    hasNonEmptyText(mergedPhone) &&
    hasNonEmptyText(mergedInstitution) &&
    hasNonEmptyText(mergedDepartment) &&
    hasNonEmptyText(mergedAcademicLevel) &&
    hasNonEmptyText(mergedAreaOfStudy) &&
    hasNonEmptyText(mergedPreferredLocation) &&
    Array.isArray(mergedInterests) &&
    mergedInterests.length > 0;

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
