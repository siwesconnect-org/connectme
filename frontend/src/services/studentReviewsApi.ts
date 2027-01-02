/**
 * Student Reviews & Feedback data boundary.
 *
 * IMPORTANT: Backend review endpoints do not exist yet. Until they do, this
 * module:
 * - resolves an async DEVELOPMENT FIXTURE for the eligible organization list.
 *   Eligibility is NOT verified against student placement records.
 * - resolves clearly marked SAMPLE review records (`source: 'fixture'`) so the
 *   list layout can be previewed. They were not submitted by the student.
 * - keeps reviews submitted in this browser session in memory, keyed by
 *   student ID so one student cannot see another student's submitted reviews.
 *
 * Nothing here is persisted to a server.
 *
 * When the backend is ready:
 * - replace `fetchStudentReviews` with a call through `apiRequest` (from `./api`)
 * - replace `createOrganizationReview` with an authenticated POST through `apiRequest`
 * - remove the organization fixture, the sample records and the in-memory store
 *
 * No Reviews component needs to change; keep the exported function signatures.
 */
import type {
  EligibleOrganization,
  OrganizationReview,
  ReviewDraft,
  ReviewPageData,
  ReviewStudentInput,
} from '../students/dashboard/Reviews_and_feedback_tab/types';
import { parseRating, sortReviewsNewestFirst } from '../students/dashboard/Reviews_and_feedback_tab/format';
import { firstReviewError, validateReviewDraft } from '../students/dashboard/Reviews_and_feedback_tab/validation';

/** Indicates the reviews list is currently backed by local development fixtures. */
export const STUDENT_REVIEWS_USES_DEV_FIXTURE = true;

/** Indicates review eligibility is currently backed by local development fixtures. */
export const REVIEW_ELIGIBILITY_USES_DEV_FIXTURE = true;

const LOAD_DELAY_MS = 450;
const SAVE_DELAY_MS = 600;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

/* -------------------------------------------------------------------------- */
/* Development fixtures (replace when backend endpoints are available)        */
/* -------------------------------------------------------------------------- */

function fixtureEligibleOrganizations(): EligibleOrganization[] {
  return [
    {
      id: 'fixture-org-1',
      name: 'Kestrel Systems Hub',
      industry: 'Technology',
      location: 'Benin City',
    },
    {
      id: 'fixture-org-2',
      name: 'Apex Grid Engineering',
      industry: 'Engineering',
      location: 'Warri',
    },
    {
      id: 'fixture-org-3',
      name: 'Verdant BioLabs Ltd',
      industry: 'Biotechnology',
      location: 'Benin City',
    },
  ];
}

/** Clearly marked sample records (`source: 'fixture'`, `studentId: null`). */
function fixtureSampleReviews(): OrganizationReview[] {
  return [
    {
      id: 'fixture-review-2',
      studentId: null,
      organizationId: 'fixture-org-1',
      organizationName: 'Kestrel Systems Hub',
      organizationIndustry: 'Technology',
      organizationLocation: 'Benin City',
      trainingQuality: 5,
      supervisionQuality: 4,
      facilities: 5,
      feedback: 'Great hands-on training and supportive supervisors.',
      status: 'submitted',
      source: 'fixture',
      createdAt: '2026-12-12T10:00:00.000Z',
    },
    {
      id: 'fixture-review-1',
      studentId: null,
      organizationId: 'fixture-org-3',
      organizationName: 'Verdant BioLabs Ltd',
      organizationIndustry: 'Biotechnology',
      organizationLocation: 'Benin City',
      trainingQuality: 4,
      supervisionQuality: 5,
      facilities: 4,
      feedback: 'Useful laboratory experience and clear instructions.',
      status: 'submitted',
      source: 'fixture',
      createdAt: '2026-12-05T09:30:00.000Z',
    },
  ];
}

// Session-only store, keyed by student ID so an account switch cannot read
// another student's submitted reviews.
const sessionReviewStores = new Map<string, OrganizationReview[]>();
let nextLocalId = 1;

function cloneReview(review: OrganizationReview): OrganizationReview {
  return { ...review };
}

/* -------------------------------------------------------------------------- */
/* Public boundary                                                            */
/* -------------------------------------------------------------------------- */

/** Retrieves the eligible organizations and reviews for the signed-in student. */
export async function fetchStudentReviews(input: ReviewStudentInput): Promise<ReviewPageData> {
  await wait(LOAD_DELAY_MS);

  // TODO(backend integration): replace with `apiRequest` for the real student's
  // eligible placements and submitted reviews. Sample records use `studentId: null`.
  const ownReviews = sessionReviewStores.get(input.id) ?? [];
  const reviews = [
    ...ownReviews.map(cloneReview),
    ...fixtureSampleReviews(),
  ];
  return {
    eligibleOrganizations: fixtureEligibleOrganizations(),
    reviews: sortReviewsNewestFirst(reviews),
  };
}

/** Creates a review. Session-only until the backend endpoint exists. */
export async function createOrganizationReview(
  input: ReviewStudentInput,
  draft: ReviewDraft,
): Promise<OrganizationReview> {
  const validationMessage = firstReviewError(validateReviewDraft(draft));
  if (validationMessage) {
    throw new Error(validationMessage);
  }

  const organization = fixtureEligibleOrganizations().find(
    (item) => item.id === draft.organizationId,
  );
  if (!organization) {
    throw new Error('Select an eligible organization from the list.');
  }

  const trainingQuality = parseRating(draft.trainingQuality);
  const supervisionQuality = parseRating(draft.supervisionQuality);
  const facilities = parseRating(draft.facilities);
  if (!trainingQuality || !supervisionQuality || !facilities) {
    throw new Error('Choose a rating from 1 to 5 stars for every category.');
  }

  const existing = sessionReviewStores.get(input.id) ?? [];
  if (existing.some((review) => review.organizationId === organization.id)) {
    throw new Error('You have already submitted a review for this organization.');
  }

  await wait(SAVE_DELAY_MS);

  // Re-read the latest collection after the delay. The duplicate check and the
  // write below run synchronously, so concurrent submissions cannot overwrite
  // each other and two submissions for the same organization cannot both pass.
  const latest = sessionReviewStores.get(input.id) ?? [];
  if (latest.some((review) => review.organizationId === organization.id)) {
    throw new Error('You have already submitted a review for this organization.');
  }

  const review: OrganizationReview = {
    id: `local-review-${Date.now()}-${nextLocalId++}`,
    studentId: input.id,
    organizationId: organization.id,
    organizationName: organization.name,
    organizationIndustry: organization.industry,
    organizationLocation: organization.location,
    trainingQuality,
    supervisionQuality,
    facilities,
    feedback: draft.feedback.trim(),
    status: 'submitted',
    source: 'session',
    createdAt: new Date().toISOString(),
  };

  // TODO(backend integration): POST through `apiRequest` and return the saved record.
  sessionReviewStores.set(input.id, [review, ...latest]);
  return cloneReview(review);
}
