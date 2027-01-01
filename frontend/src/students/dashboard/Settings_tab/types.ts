/**
 * Frontend data contracts for the Student Dashboard Settings tab.
 *
 * These types describe what the Settings UI needs. Backend field names may
 * differ; map them inside `services/studentSettingsApi.ts`.
 */

export interface AccountSettingsValues {
  fullName: string;
  email: string;
  phoneNumber: string;
}

export type NotificationPreferenceKey =
  | 'applicationUpdates'
  | 'newMessages'
  | 'opportunityUpdates';

export type NotificationPreferences = Record<NotificationPreferenceKey, boolean>;

export type PrivacyFieldKey = 'dateOfBirth' | 'gender' | 'phoneNumber' | 'gpa';

export type PrivacyFieldVisibility = Record<PrivacyFieldKey, boolean>;

export interface ProfilePrivacySettings {
  /** Master switch: when off, no profile fields are shared. */
  shareProfileSections: boolean;
  /** Fields to share when profile sharing is on. */
  fields: PrivacyFieldVisibility;
}

export interface StudentSettingsData {
  account: AccountSettingsValues;
  notificationPreferences: NotificationPreferences;
  privacy: ProfilePrivacySettings;
}

/** Minimal input needed from the signed-in session to build the Settings view. */
export interface StudentSettingsInput {
  id: string;
  email: string;
  profile: Record<string, unknown> | null;
}

export interface AccountSettingsSaveInput {
  studentId: string;
  /** Email from the current session, used to detect a requested email change. */
  currentEmail: string;
  values: AccountSettingsValues;
}

export interface AccountSettingsSaveResult {
  /** Values that are now stored. */
  account: AccountSettingsValues;
  /** True when the student entered a new email, which has no backend endpoint yet. */
  emailChangePending: boolean;
}

export interface PasswordChangeInput {
  currentPassword: string;
  newPassword: string;
}
