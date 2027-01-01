/**
 * Frontend data contracts for the Student Dashboard Applications tab.
 *
 * These types describe what the Applications UI needs from the backend.
 * Map backend field names inside `services/studentApplicationsApi.ts`.
 */

export type ApplicationStatus = 'pending' | 'shortlisted' | 'accepted' | 'rejected';

export interface StudentApplication {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  organizationName: string;
  organizationLogoUrl: string | null;
  /** ISO date string for the submission time. */
  submittedAt: string;
  status: ApplicationStatus;
  /** Field or category of the opportunity, e.g. "Frontend Development". */
  opportunityField: string;
  location: string;
  /** Message from the organization about this application, if any. */
  organizationResponse: string | null;
}

export type ApplicationStatusFilter = 'all' | ApplicationStatus;

export interface StudentApplicationsInput {
  studentId: string;
}
