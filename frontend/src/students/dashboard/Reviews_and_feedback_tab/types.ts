/**
 * Frontend data contracts for the Student Reviews & Feedback tab.
 *
 * These types describe what the reviews UI needs. Backend field names may
 * differ; map them inside `services/studentReviewsApi.ts`.
 */

export type ReviewRating = 1 | 2 | 3 | 4 | 5;

/** Organization the student is allowed to review in this frontend preview. */
export interface EligibleOrganization {
  id: string;
  name: string;
  industry: string;
  location: string;
}

/**
 * `fixture` records are clearly marked sample data and were not submitted by
 * the signed-in student. `session` records were created in this browser session.
 */
export type ReviewSource = 'fixture' | 'session';

export interface OrganizationReview {
  id: string;
  /** Student ID for submitted records. Fixture samples use `null`. */
  studentId: string | null;
  organizationId: string;
  organizationName: string;
  organizationIndustry: string;
  organizationLocation: string;
  trainingQuality: ReviewRating;
  supervisionQuality: ReviewRating;
  facilities: ReviewRating;
  feedback: string;
  status: 'submitted';
  source: ReviewSource;
  /** ISO date string for when the review was submitted. */
  createdAt: string;
}

/** Data required from the signed-in student session. */
export interface ReviewStudentInput {
  id: string;
}

/** Form values used to create a review. Ratings use `0` when not selected yet. */
export interface ReviewDraft {
  organizationId: string;
  trainingQuality: number;
  supervisionQuality: number;
  facilities: number;
  feedback: string;
}

export interface ReviewPageData {
  eligibleOrganizations: EligibleOrganization[];
  reviews: OrganizationReview[];
}
