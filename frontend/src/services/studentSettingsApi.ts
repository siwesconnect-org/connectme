/**
 * Student Dashboard Settings data boundary.
 *
 * IMPORTANT: Settings backend endpoints do not exist yet (except the existing
 * student profile PATCH used for name and phone). This module:
 * - builds account values from the signed-in session profile,
 * - resolves async DEVELOPMENT FIXTURES for notification preferences and
 *   privacy controls,
 * - keeps notification and privacy changes in memory for the browser session,
 * - rejects password changes until a backend endpoint exists.
 *
 * Nothing here is persisted to a server except the existing profile PATCH
 * (`full_name`, `phone_number`).
 *
 * When the backend is ready:
 * - replace the fixtures in `fetchStudentSettings` with a `apiRequest` GET
 * - add email change support through a verified backend endpoint
 * - add a password update endpoint and resolve `updateStudentPassword`
 * - replace the in-memory notification/privacy stores with `apiRequest` PATCH
 *   calls and remove the fixtures and `wait` helper
 *
 * No Settings component needs to change; keep the exported function signatures.
 */
import { apiRequest, getStoredAuth, updateStoredProfile } from './api';
import type {
  AccountSettingsSaveInput,
  AccountSettingsSaveResult,
  AccountSettingsValues,
  NotificationPreferences,
  PasswordChangeInput,
  ProfilePrivacySettings,
  StudentSettingsData,
  StudentSettingsInput,
} from '../students/dashboard/Settings_tab/types';

/** Indicates notification preferences are currently backed by local fixtures. */
export const NOTIFICATION_PREFERENCES_USE_DEV_FIXTURE = true;

/** Indicates privacy controls are currently backed by local fixtures. */
export const PROFILE_PRIVACY_USE_DEV_FIXTURE = true;

/** Indicates password updates require a backend endpoint that does not exist yet. */
export const PASSWORD_UPDATE_PENDING_BACKEND = true;

const FIXTURE_DELAY_MS = 400;
const SAVE_DELAY_MS = 500;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function stringField(profile: Record<string, unknown> | null, key: string): string {
  const value = profile?.[key];
  return typeof value === 'string' ? value.trim() : '';
}

/* -------------------------------------------------------------------------- */
/* Development fixtures (replace when backend endpoints are available)        */
/* -------------------------------------------------------------------------- */

function fixtureNotificationPreferences(): NotificationPreferences {
  return {
    applicationUpdates: true,
    newMessages: true,
    opportunityUpdates: false,
  };
}

function fixtureProfilePrivacy(): ProfilePrivacySettings {
  return {
    shareProfileSections: true,
    fields: {
      dateOfBirth: false,
      gender: false,
      phoneNumber: false,
      gpa: false,
    },
  };
}

// Session-only stores, keyed by student ID so an account switch cannot read
// another student's preferences.
const notificationStores = new Map<string, NotificationPreferences>();
const privacyStores = new Map<string, ProfilePrivacySettings>();

function clonePreferences(value: NotificationPreferences): NotificationPreferences {
  return { ...value };
}

function clonePrivacy(value: ProfilePrivacySettings): ProfilePrivacySettings {
  return { shareProfileSections: value.shareProfileSections, fields: { ...value.fields } };
}

/* -------------------------------------------------------------------------- */
/* Public boundary                                                            */
/* -------------------------------------------------------------------------- */

/** Loads the Settings data for the signed-in student. */
export async function fetchStudentSettings(
  input: StudentSettingsInput,
): Promise<StudentSettingsData> {
  await wait(FIXTURE_DELAY_MS);

  const account: AccountSettingsValues = {
    fullName: stringField(input.profile, 'full_name'),
    email: stringField(input.profile, 'email') || input.email,
    phoneNumber: stringField(input.profile, 'phone_number'),
  };

  // TODO(backend integration): fetch notification and privacy settings from the API.
  const storedNotifications = notificationStores.get(input.id);
  const storedPrivacy = privacyStores.get(input.id);
  return {
    account,
    notificationPreferences: storedNotifications
      ? clonePreferences(storedNotifications)
      : fixtureNotificationPreferences(),
    privacy: storedPrivacy ? clonePrivacy(storedPrivacy) : fixtureProfilePrivacy(),
  };
}

/**
 * Saves the account name and phone through the existing student profile PATCH.
 * Email changes have no backend endpoint yet and are reported as pending.
 */
export async function saveAccountSettings(
  input: AccountSettingsSaveInput,
): Promise<AccountSettingsSaveResult> {
  const fullName = input.values.fullName.trim();
  const email = input.values.email.trim();
  const phoneNumber = input.values.phoneNumber.trim();

  if (!fullName) {
    throw new Error('Full name is required.');
  }
  if (!email) {
    throw new Error('Email address is required.');
  }
  if (!phoneNumber) {
    throw new Error('Phone number is required.');
  }

  const response = await apiRequest<{ profile: Record<string, unknown> }>(
    '/auth/student/profile',
    {
      method: 'PATCH',
      body: {
        full_name: fullName,
        phone_number: phoneNumber,
      },
    },
  );

  updateStoredProfile(response.profile);

  const sessionEmail =
    stringField(response.profile, 'email') ||
    input.currentEmail.trim() ||
    getStoredAuth()?.user.email ||
    '';

  // TODO(backend integration): send email changes through a verified email update endpoint.
  // The current profile PATCH does not accept email, so keep the stored email.
  const emailChangePending =
    email.toLowerCase() !== sessionEmail.toLowerCase();

  return {
    account: {
      fullName: stringField(response.profile, 'full_name') || fullName,
      email: sessionEmail || email,
      phoneNumber: stringField(response.profile, 'phone_number') || phoneNumber,
    },
    emailChangePending,
  };
}

/**
 * Updates the student's password.
 * TODO(backend integration): no authenticated password change endpoint exists yet.
 */
export async function updateStudentPassword(input: PasswordChangeInput): Promise<void> {
  if (!input.currentPassword) {
    throw new Error('Enter your current password.');
  }
  if (!input.newPassword) {
    throw new Error('Enter a new password.');
  }
  // TODO(backend integration): call the password update endpoint through `apiRequest`.
  // Never resolve until the backend confirms the change.
  throw new Error(
    'Password updates are not available yet. A backend endpoint is still needed, so your password was not changed.',
  );
}

/** Saves notification preferences for this browser session only. */
export async function saveNotificationPreferences(
  studentId: string,
  preferences: NotificationPreferences,
): Promise<NotificationPreferences> {
  await wait(SAVE_DELAY_MS);

  // TODO(backend integration): PATCH the notification preferences endpoint.
  const saved = clonePreferences(preferences);
  notificationStores.set(studentId, saved);
  return clonePreferences(saved);
}

/** Saves profile sharing controls for this browser session only. */
export async function saveProfilePrivacy(
  studentId: string,
  privacy: ProfilePrivacySettings,
): Promise<ProfilePrivacySettings> {
  await wait(SAVE_DELAY_MS);

  // TODO(backend integration): PATCH the profile privacy endpoint.
  const saved = clonePrivacy(privacy);
  privacyStores.set(studentId, saved);
  return clonePrivacy(saved);
}
