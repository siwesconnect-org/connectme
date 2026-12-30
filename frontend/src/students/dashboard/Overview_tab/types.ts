/**
 * Frontend data contracts for the Student Dashboard Overview tab.
 *
 * These types describe what the Overview UI needs from the backend.
 * Backend field names may differ; map them inside `services/studentOverviewApi.ts`.
 */

export type ApplicationStatus =
  | 'pending'
  | 'under_review'
  | 'shortlisted'
  | 'accepted'
  | 'rejected';

export type ApplicationStatusCounts = Record<ApplicationStatus, number>;

export interface StudentOverviewProfile {
  id: string;
  fullName: string;
  email: string;
  avatarUrl: string | null;
  /** Course or degree programme, e.g. "B.Sc. Computer Science". */
  course: string;
  /** Current academic level, e.g. "400 Level". */
  academicLevel: string;
  institution: string;
}

export interface ApplicationSummaryData {
  /** Count of submitted application records (excludes drafts, views and bookmarks). */
  totalSubmitted: number;
  statusCounts: ApplicationStatusCounts;
}

export interface ApplicationRecord {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  organizationName: string;
  /** ISO date string for the submission time. */
  submittedAt: string;
  status: ApplicationStatus;
}

export interface ProfileCompletionData {
  /** 0–100, supplied by the backend. */
  percentage: number;
  completedSections: number;
  totalSections: number;
  requiredComplete: boolean;
  /** Message shown below the progress bar. */
  message: string;
}

export interface OrganizationRecord {
  id: string;
  name: string;
  logoUrl: string | null;
  industry: string;
  location: string;
}

export type NotificationType = 'application_update' | 'message' | 'opportunity' | 'account';

export interface NotificationRecord {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  /** ISO date string. */
  createdAt: string;
  read: boolean;
}

export interface OpportunityRecord {
  id: string;
  title: string;
  organizationName: string;
  location: string;
  /** ISO date string for the application deadline. */
  deadline: string;
}

export interface StudentOverviewData {
  profile: StudentOverviewProfile;
  applicationSummary: ApplicationSummaryData;
  profileCompletion: ProfileCompletionData;
  recentApplications: ApplicationRecord[];
  recommendedOrganizations: OrganizationRecord[];
  notifications: NotificationRecord[];
  newOpportunities: OpportunityRecord[];
}

/** Minimal input needed from the signed-in session to build the student profile. */
export interface StoredStudentProfileInput {
  id: string;
  email: string;
  profile: Record<string, unknown> | null;
}
