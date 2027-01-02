import type { ReviewDraft } from './types';

export const FEEDBACK_MIN_LENGTH = 20;
export const FEEDBACK_MAX_LENGTH = 600;

export type ReviewDraftErrors = Partial<Record<keyof ReviewDraft, string>>;

function isValidRating(value: number): boolean {
  return Number.isInteger(value) && value >= 1 && value <= 5;
}

/** Shared validation used by the review form and the review service. */
export function validateReviewDraft(draft: ReviewDraft): ReviewDraftErrors {
  const errors: ReviewDraftErrors = {};

  if (!draft.organizationId.trim()) {
    errors.organizationId = 'Select the organization you are reviewing.';
  }
  if (!isValidRating(draft.trainingQuality)) {
    errors.trainingQuality = 'Choose a training quality rating from 1 to 5 stars.';
  }
  if (!isValidRating(draft.supervisionQuality)) {
    errors.supervisionQuality = 'Choose a supervision rating from 1 to 5 stars.';
  }
  if (!isValidRating(draft.facilities)) {
    errors.facilities = 'Choose a facilities rating from 1 to 5 stars.';
  }

  const feedback = draft.feedback.trim();
  if (!feedback) {
    errors.feedback = 'Tell us about your SIWES experience.';
  } else if (feedback.length < FEEDBACK_MIN_LENGTH) {
    errors.feedback = `Add at least ${FEEDBACK_MIN_LENGTH} characters so organizations can understand your experience.`;
  } else if (feedback.length > FEEDBACK_MAX_LENGTH) {
    errors.feedback = `Keep your feedback under ${FEEDBACK_MAX_LENGTH} characters.`;
  }

  return errors;
}

/** Returns the first validation message, or `null` when the draft is valid. */
export function firstReviewError(errors: ReviewDraftErrors): string | null {
  for (const key of Object.keys(errors) as (keyof ReviewDraft)[]) {
    const message = errors[key];
    if (message) return message;
  }
  return null;
}
