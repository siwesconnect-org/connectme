import { ApiRequestError, apiRequest, clearSession, saveSession, updateStoredProfile } from './api';
import type { AuthResponse } from './api';

export const SUPPORT_EMAIL = 'siwesconnect@gmail.com';
export const SUPPORT_PHONE = '+2349025968416';

export class AuthRequestError extends Error {
  code: string;
  status: number;

  constructor(code: string, message: string, status = 0) {
    super(message);
    this.name = 'AuthRequestError';
    this.code = code;
    this.status = status;
  }
}

async function callApi<T>(path: string, options: { method?: string; body?: unknown }): Promise<T> {
  try {
    return await apiRequest<T>(path, options);
  } catch (error) {
    if (error instanceof ApiRequestError) {
      throw new AuthRequestError(error.code, error.message, error.status);
    }
    throw error;
  }
}

/* -------------------------------------------------------------------------- */
/* Student auth                                                               */
/* -------------------------------------------------------------------------- */

export async function registerStudent(input: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  institution: string;
  department: string;
  academicLevel: string;
  areaOfStudy: string;
  preferredLocation: string;
  interests: string[];
}): Promise<void> {
  await callApi('/auth/student/register', {
    method: 'POST',
    body: {
      full_name: input.fullName,
      email: input.email,
      phone_number: input.phone,
      password: input.password,
      institution: input.institution,
      department: input.department,
      academic_level: input.academicLevel,
      area_of_study: input.areaOfStudy,
      preferred_location: input.preferredLocation,
      areas_of_interest: input.interests,
    },
  });
}

export async function signInStudent(email: string, password: string): Promise<AuthResponse> {
  const response = await callApi<AuthResponse>('/auth/student/login', {
    method: 'POST',
    body: { email, password },
  });
  saveSession(response);
  return response;
}

export async function registerStudentWithGoogle(credential: string): Promise<AuthResponse> {
  const response = await callApi<AuthResponse>('/auth/student/google', {
    method: 'POST',
    body: { credential, mode: 'register' },
  });
  saveSession(response);
  return response;
}

export async function loginStudentWithGoogle(credential: string): Promise<AuthResponse> {
  const response = await callApi<AuthResponse>('/auth/student/google', {
    method: 'POST',
    body: { credential, mode: 'login' },
  });
  saveSession(response);
  return response;
}

export async function sendStudentVerificationOtp(email: string): Promise<void> {
  await callApi('/auth/student/verify-email/send', {
    method: 'POST',
    body: { email },
  });
}

export async function resendStudentVerificationCode(email: string): Promise<void> {
  await callApi('/auth/student/verify-email/resend', {
    method: 'POST',
    body: { email },
  });
}

export async function verifyStudentEmail(email: string, code: string): Promise<AuthResponse> {
  const response = await callApi<AuthResponse>('/auth/student/verify-email/confirm', {
    method: 'POST',
    body: { email, code },
  });
  saveSession(response);
  return response;
}

export async function updateStudentProfile(input: {
  fullName: string;
  phone: string;
  institution: string;
  department: string;
  academicLevel: string;
  areaOfStudy: string;
  preferredLocation: string;
  interests: string[];
}): Promise<void> {
  const response = await callApi<{ profile: Record<string, unknown> }>('/auth/student/profile', {
    method: 'PATCH',
    body: {
      full_name: input.fullName,
      phone_number: input.phone,
      institution: input.institution,
      department: input.department,
      academic_level: input.academicLevel,
      area_of_study: input.areaOfStudy,
      preferred_location: input.preferredLocation,
      areas_of_interest: input.interests,
    },
  });
  updateStoredProfile(response.profile);
}

export type StudentProfilePatch = {
  fullName?: string;
  phone?: string;
  institution?: string;
  department?: string;
  academicLevel?: string;
  areaOfStudy?: string;
  preferredLocation?: string;
  interests?: string[];
};

/** Loads the latest student profile from the API and refreshes the stored session copy. */
export async function fetchStudentProfile(): Promise<Record<string, unknown> | null> {
  const response = await callApi<{ profile: Record<string, unknown> | null }>('/auth/me', {
    method: 'GET',
  });
  if (response.profile) {
    updateStoredProfile(response.profile);
  }
  return response.profile ?? null;
}

/** Updates only the provided student profile fields through the existing PATCH endpoint. */
export async function patchStudentProfile(input: StudentProfilePatch): Promise<Record<string, unknown>> {
  const body: Record<string, unknown> = {};
  if (input.fullName !== undefined) body.full_name = input.fullName;
  if (input.phone !== undefined) body.phone_number = input.phone;
  if (input.institution !== undefined) body.institution = input.institution;
  if (input.department !== undefined) body.department = input.department;
  if (input.academicLevel !== undefined) body.academic_level = input.academicLevel;
  if (input.areaOfStudy !== undefined) body.area_of_study = input.areaOfStudy;
  if (input.preferredLocation !== undefined) body.preferred_location = input.preferredLocation;
  if (input.interests !== undefined) body.areas_of_interest = input.interests;

  const response = await callApi<{ profile: Record<string, unknown> }>('/auth/student/profile', {
    method: 'PATCH',
    body,
  });
  updateStoredProfile(response.profile);
  return response.profile;
}

export async function sendStudentPasswordResetOtp(email: string): Promise<void> {
  await callApi('/auth/student/forgot-password/send', {
    method: 'POST',
    body: { email },
  });
}

export async function resendStudentPasswordResetOtp(email: string): Promise<void> {
  await callApi('/auth/student/forgot-password/resend', {
    method: 'POST',
    body: { email },
  });
}

export async function verifyStudentPasswordResetOtp(email: string, code: string): Promise<void> {
  await callApi('/auth/student/forgot-password/verify', {
    method: 'POST',
    body: { email, code },
  });
}

export async function resetStudentPassword(
  email: string,
  code: string,
  newPassword: string,
): Promise<void> {
  await callApi('/auth/student/forgot-password/reset', {
    method: 'POST',
    body: { email, code, new_password: newPassword },
  });
}

export async function signOutStudent(): Promise<void> {
  try {
    await callApi('/auth/student/logout', { method: 'POST' });
  } catch {
    // Clear the local session even if the server call fails.
  } finally {
    clearSession();
  }
}

/* -------------------------------------------------------------------------- */
/* Organization auth                                                          */
/* -------------------------------------------------------------------------- */

export async function registerOrganization(input: {
  organizationName: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  address: string;
  password: string;
}): Promise<void> {
  await callApi('/auth/organization/register', {
    method: 'POST',
    body: {
      organization_name: input.organizationName,
      email: input.email,
      phone_number: input.phone,
      state: input.state,
      city: input.city,
      address: input.address,
      password: input.password,
    },
  });
}

export async function signInOrganization(email: string, password: string): Promise<AuthResponse> {
  const response = await callApi<AuthResponse>('/auth/organization/login', {
    method: 'POST',
    body: { email, password },
  });
  saveSession(response);
  return response;
}

export async function registerOrganizationWithGoogle(credential: string): Promise<AuthResponse> {
  const response = await callApi<AuthResponse>('/auth/organization/google', {
    method: 'POST',
    body: { credential, mode: 'register' },
  });
  saveSession(response);
  return response;
}

export async function loginOrganizationWithGoogle(credential: string): Promise<AuthResponse> {
  const response = await callApi<AuthResponse>('/auth/organization/google', {
    method: 'POST',
    body: { credential, mode: 'login' },
  });
  saveSession(response);
  return response;
}

export async function updateOrganizationProfile(input: {
  organizationName: string;
  phone: string;
  state: string;
  city: string;
  address: string;
}): Promise<void> {
  const response = await callApi<{ profile: Record<string, unknown> }>('/auth/organization/profile', {
    method: 'PATCH',
    body: {
      organization_name: input.organizationName,
      phone_number: input.phone,
      state: input.state,
      city: input.city,
      address: input.address,
    },
  });
  updateStoredProfile(response.profile);
}

export async function sendOrganizationVerificationOtp(email: string): Promise<void> {
  await callApi('/auth/organization/verify-email/send', {
    method: 'POST',
    body: { email },
  });
}

export async function resendOrganizationVerificationCode(email: string): Promise<void> {
  await callApi('/auth/organization/verify-email/resend', {
    method: 'POST',
    body: { email },
  });
}

export async function verifyOrganizationEmail(email: string, code: string): Promise<AuthResponse> {
  const response = await callApi<AuthResponse>('/auth/organization/verify-email/confirm', {
    method: 'POST',
    body: { email, code },
  });
  saveSession(response);
  return response;
}

export async function sendOrganizationPasswordResetOtp(email: string): Promise<void> {
  await callApi('/auth/organization/forgot-password/send', {
    method: 'POST',
    body: { email },
  });
}

export async function resendOrganizationPasswordResetOtp(email: string): Promise<void> {
  await callApi('/auth/organization/forgot-password/resend', {
    method: 'POST',
    body: { email },
  });
}

export async function verifyOrganizationPasswordResetOtp(
  email: string,
  code: string,
): Promise<void> {
  await callApi('/auth/organization/forgot-password/verify', {
    method: 'POST',
    body: { email, code },
  });
}

export async function resetOrganizationPassword(
  email: string,
  code: string,
  newPassword: string,
): Promise<void> {
  await callApi('/auth/organization/forgot-password/reset', {
    method: 'POST',
    body: { email, code, new_password: newPassword },
  });
}

export async function signOutOrganization(): Promise<void> {
  try {
    await callApi('/auth/organization/logout', { method: 'POST' });
  } catch {
    // Clear the local session even if the server call fails.
  } finally {
    clearSession();
  }
}
