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
import type { AuthProvider, UserRole } from "../types/express.d.js";
import type {
  OrganizationGoogleAuthInput,
  OrganizationLoginInput,
  OrganizationProfileUpdateInput,
  OrganizationRegisterInput,
} from "./auth.schemas.js";

interface ProfileRow {
  id: string;
  email: string;
  role: UserRole;
  auth_provider: AuthProvider;
}

interface OrganizationProfileRow {
  user_id: string;
  organization_name: string;
  phone_number: string | null;
  location: string | null;
  address: string | null;
  is_verified: boolean;
  profile_completed: boolean;
  created_at: string;
  updated_at: string;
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
      console.error(`Failed to rollback organization user after ${context}:`, deleteError);
    }
  } catch (rollbackError) {
    if (process.env.NODE_ENV !== "production") {
      console.error(`Failed to rollback organization user after ${context}:`, rollbackError);
    }
  }
}

export async function registerOrganization(input: OrganizationRegisterInput) {
  const supabaseAdmin = getSupabaseAdmin();

  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email: input.email,
    password: input.password,
    email_confirm: false,
    app_metadata: { role: "ORGANIZATION", provider: "email" },
    user_metadata: {
      organization_name: input.organization_name,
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
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to create organization account");
  }

  const userId = data.user.id;

  // The database trigger may default new profiles to STUDENT; set the role explicitly.
  const { error: roleError } = await supabaseAdmin
    .from("profiles")
    .update({ role: "ORGANIZATION", auth_provider: "email" })
    .eq("id", userId);

  if (roleError) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to set organization role during registration:", roleError);
    }
    await rollbackCreatedUser(userId, "profiles role update error");
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete organization account setup");
  }

  const { data: organizationProfile, error: profileError } = await supabaseAdmin
    .from("organization_profiles")
    .upsert({
      user_id: userId,
      organization_name: input.organization_name,
      phone_number: input.phone_number,
      location: `${input.city}, ${input.state}`,
      address: input.address,
      profile_completed: true,
    })
    .select("*")
    .single();

  if (profileError || !organizationProfile) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to save organization_profiles during registration:", profileError);
    }
    await rollbackCreatedUser(userId, "organization_profiles upsert error");
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete organization profile setup");
  }

  try {
    await issueEmailOtp({
      userId,
      email: input.email,
      purpose: "EMAIL_VERIFICATION",
      greetingName: input.organization_name,
    });
  } catch (otpError) {
    await rollbackCreatedUser(userId, "verification email failure");
    throw otpError;
  }

  await trySendWelcomeEmail({
    to: input.email,
    name: input.organization_name,
    role: "ORGANIZATION",
  });

  return {
    user: {
      id: userId,
      email: data.user.email ?? input.email,
      role: "ORGANIZATION" as const,
      authProvider: "email" as const,
    },
    profile: organizationProfile as OrganizationProfileRow,
    session: null,
    requiresEmailConfirmation: true,
  };
}

export async function sendOrganizationPasswordResetOtp(email: string): Promise<void> {
  await requestPasswordResetOtp({ email, role: "ORGANIZATION" });
}

export async function verifyOrganizationPasswordResetCode(params: {
  email: string;
  code: string;
}): Promise<{ verified: true }> {
  return verifyPasswordResetCode({ email: params.email, role: "ORGANIZATION", code: params.code });
}

export async function resetOrganizationPassword(params: {
  email: string;
  code: string;
  newPassword: string;
}): Promise<{ reset: true }> {
  return resetPasswordWithOtp({
    email: params.email,
    role: "ORGANIZATION",
    code: params.code,
    newPassword: params.newPassword,
  });
}

export async function loginOrganization(input: OrganizationLoginInput) {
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
        "Please verify your email address before logging in"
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
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load organization profile");
  }

  if (!profile) {
    throw new AppError(401, "UNAUTHORIZED", "Organization profile not found");
  }

  if ((profile as ProfileRow).role !== "ORGANIZATION") {
    throw new AppError(
      403,
      "FORBIDDEN",
      "This login endpoint is restricted to organization accounts"
    );
  }

  if ((profile as ProfileRow).auth_provider === "google") {
    throw new AppError(
      403,
      "ACCOUNT_USES_GOOGLE",
      "This account was created with Google. Please sign in with Google."
    );
  }

  const { data: organizationProfile, error: organizationError } = await supabaseAdmin
    .from("organization_profiles")
    .select("*")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (organizationError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load organization profile");
  }

  const row = (organizationProfile as OrganizationProfileRow | null) ?? null;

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

export async function authenticateOrganizationWithGoogle(input: OrganizationGoogleAuthInput) {
  const { existing, hintEmail } = await precheckGoogleAccount({
    credential: input.credential,
    role: "ORGANIZATION",
    mode: input.mode,
  });

  const googleUser = await verifyGoogleCredential(input.credential);

  let profile =
    hintEmail === googleUser.email
      ? existing
      : await findProfileByEmail(googleUser.email);

  if (profile) {
    assertExistingAccountCanUseGoogle(profile, "ORGANIZATION", input.mode);

    const supabaseAdmin = getSupabaseAdmin();
    let { data: organizationProfile, error: organizationError } = await supabaseAdmin
      .from("organization_profiles")
      .select("*")
      .eq("user_id", profile.id)
      .maybeSingle();

    if (organizationError) {
      throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load organization profile");
    }

    if (!organizationProfile) {
      const { data: created, error: createError } = await supabaseAdmin
        .from("organization_profiles")
        .upsert({
          user_id: profile.id,
          organization_name: "",
          profile_completed: false,
        })
        .select("*")
        .single();

      if (createError || !created) {
        throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load organization profile");
      }
      organizationProfile = created;
    }

    const row = organizationProfile as OrganizationProfileRow;

    return {
      user: formatAuthUser(profile),
      profile: row,
      session: googleUser.session,
      profileCompleted: row.profile_completed ?? false,
      isNewUser: false,
    };
  }

  if (input.mode === "login") {
    throw new AppError(
      404,
      "ACCOUNT_NOT_FOUND",
      "No organization account found for this email. Please use the registration screen"
    );
  }

  const supabaseAdmin = getSupabaseAdmin();

  const { error: roleError } = await supabaseAdmin
    .from("profiles")
    .update({ role: "ORGANIZATION", auth_provider: "google" })
    .eq("id", googleUser.id);

  if (roleError) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to set organization role for Google user:", roleError);
    }
    await rollbackCreatedUser(googleUser.id, "Google organization role update error");
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete organization account setup");
  }

  // Remove the student stub row the trigger may have created for this organization.
  await supabaseAdmin.from("student_profiles").delete().eq("user_id", googleUser.id);

  const { data: organizationProfile, error: profileError } = await supabaseAdmin
    .from("organization_profiles")
    .upsert({
      user_id: googleUser.id,
      organization_name: "",
      profile_completed: false,
    })
    .select("*")
    .single();

  if (profileError || !organizationProfile) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to create organization_profiles for Google user:", profileError);
    }
    await rollbackCreatedUser(googleUser.id, "Google organization profile create error");
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete organization profile setup");
  }

  profile = await findProfileById(googleUser.id);
  if (!profile) {
    await rollbackCreatedUser(googleUser.id, "Google organization profile lookup error");
    throw new AppError(500, "REGISTRATION_FAILED", "Failed to complete organization account setup");
  }

  await trySendWelcomeEmail({
    to: googleUser.email,
    name: googleUser.name || undefined,
    role: "ORGANIZATION",
  });

  return {
    user: formatAuthUser(profile),
    profile: organizationProfile as OrganizationProfileRow,
    session: googleUser.session,
    profileCompleted: false,
    isNewUser: true,
  };
}

export async function logoutOrganization(accessToken: string): Promise<void> {
  try {
    const { error } = await getSupabaseAdmin().auth.admin.signOut(accessToken, "local");
    if (error) {
      console.warn("Supabase signOut warning:", error.message);
    }
  } catch (err) {
    console.warn("Supabase signOut error:", err);
  }
}

export async function sendOrganizationVerificationOtp(email: string): Promise<void> {
  const supabaseAdmin = getSupabaseAdmin();
  const normalizedEmail = email.trim().toLowerCase();

  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("id, email, role")
    .eq("email", normalizedEmail)
    .maybeSingle();

  if (profileError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load organization profile");
  }

  const roleProfile = profile as { id: string; email: string; role: UserRole } | null;
  if (!roleProfile || roleProfile.role !== "ORGANIZATION") {
    throw new AppError(404, "ACCOUNT_NOT_FOUND", "No organization account was found for this email");
  }

  const { data: organizationProfile } = await supabaseAdmin
    .from("organization_profiles")
    .select("organization_name")
    .eq("user_id", roleProfile.id)
    .maybeSingle();

  await issueEmailOtp({
    userId: roleProfile.id,
    email: normalizedEmail,
    purpose: "EMAIL_VERIFICATION",
    greetingName: (organizationProfile as { organization_name?: string } | null)?.organization_name,
  });
}

export async function verifyOrganizationEmailOtp(params: {
  email: string;
  code: string;
}): Promise<{
  verified: true;
  user: ReturnType<typeof formatAuthUser>;
  profile: OrganizationProfileRow | null;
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
    throw new AppError(
      500,
      "EMAIL_VERIFICATION_FAILED",
      "Could not verify your email. Please try again."
    );
  }

  const profile = await findProfileById(userId);
  if (!profile || profile.role !== "ORGANIZATION") {
    throw new AppError(403, "FORBIDDEN", "This verification is not valid for an organization account");
  }

  const { data: organizationProfile, error: organizationError } = await supabaseAdmin
    .from("organization_profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (organizationError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load organization profile");
  }

  let session;
  try {
    session = await createSessionForVerifiedEmail(email);
  } catch (sessionError) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Failed to create session after organization email verification:", sessionError);
    }
    throw new AppError(500, "SESSION_FAILED", "Your email was verified, but we could not sign you in. Please log in.");
  }

  const row = (organizationProfile as OrganizationProfileRow | null) ?? null;

  return {
    verified: true,
    user: formatAuthUser(profile),
    profile: row,
    session,
    profileCompleted: row?.profile_completed ?? false,
  };
}

export async function updateOrganizationProfile(
  userId: string,
  input: OrganizationProfileUpdateInput
) {
  const supabaseAdmin = getSupabaseAdmin();

  const { data: existingProfile, error: fetchError } = await supabaseAdmin
    .from("organization_profiles")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (fetchError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load organization profile");
  }

  if (!existingProfile) {
    throw new AppError(404, "PROFILE_NOT_FOUND", "Organization profile not found");
  }

  const { data: updatedProfile, error: updateError } = await supabaseAdmin
    .from("organization_profiles")
    .update({
      organization_name: input.organization_name,
      phone_number: input.phone_number,
      location: `${input.city}, ${input.state}`,
      address: input.address,
      profile_completed: true,
    })
    .eq("user_id", userId)
    .select("*")
    .single();

  if (updateError || !updatedProfile) {
    throw new AppError(500, "PROFILE_UPDATE_FAILED", "Failed to update organization profile");
  }

  return updatedProfile as OrganizationProfileRow;
}

export async function getCurrentOrganizationProfile(userId: string) {
  const supabaseAdmin = getSupabaseAdmin();

  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("id, email, role, auth_provider")
    .eq("id", userId)
    .maybeSingle();

  if (profileError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load organization profile");
  }

  if (!profile) {
    throw new AppError(404, "PROFILE_NOT_FOUND", "Organization profile not found");
  }

  const { data: organizationProfile, error: organizationError } = await supabaseAdmin
    .from("organization_profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (organizationError) {
    throw new AppError(500, "INTERNAL_SERVER_ERROR", "Failed to load organization profile");
  }

  return {
    user: formatUser(profile as ProfileRow),
    profile: (organizationProfile as OrganizationProfileRow | null) ?? null,
  };
}
