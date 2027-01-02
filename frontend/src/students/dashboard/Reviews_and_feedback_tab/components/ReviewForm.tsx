import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, Check, CheckCircle2, Info, Loader2, Star } from 'lucide-react';
import { createOrganizationReview } from '../../../../services/studentReviewsApi';
import type { EligibleOrganization, OrganizationReview, ReviewRating } from '../types';
import {
  FEEDBACK_MAX_LENGTH,
  FEEDBACK_MIN_LENGTH,
  validateReviewDraft,
} from '../validation';
import type { ReviewDraftErrors } from '../validation';
import { StarRating } from './StarRating';

type ReviewFormProps = {
  studentId: string;
  organizations: EligibleOrganization[];
  existingReviews: OrganizationReview[];
  onCreated: (review: OrganizationReview) => void;
};

const fieldClass =
  'h-11 w-full rounded-lg border bg-white px-3.5 text-[13.5px] text-navy transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2';
const normalFieldClass = `${fieldClass} border-slate-300 focus:border-emerald-deep focus:ring-emerald/20`;
const errorFieldClass = `${fieldClass} border-red-400 focus:border-red-500 focus:ring-red-500/15`;

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-600">
      <AlertCircle aria-hidden="true" size={13} strokeWidth={2} className="shrink-0" />
      {message}
    </p>
  );
}

type RatingFieldProps = {
  name: 'trainingQuality' | 'supervisionQuality' | 'facilities';
  label: string;
  value: number;
  error?: string;
  disabled: boolean;
  onChange: (value: ReviewRating) => void;
};

function RatingField({ name, label, value, error, disabled, onChange }: RatingFieldProps) {
  const errorId = `review-${name}-error`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
      <span className="text-[12.5px] font-semibold text-navy">{label}</span>
      <StarRating
        label={label}
        value={value}
        onChange={onChange}
        disabled={disabled}
        invalid={Boolean(error)}
        describedBy={error ? errorId : undefined}
      />
      {error && (
        <div className="basis-full">
          <FieldError id={errorId} message={error} />
        </div>
      )}
    </div>
  );
}

export function ReviewForm({
  studentId,
  organizations,
  existingReviews,
  onCreated,
}: ReviewFormProps) {
  const [organizationId, setOrganizationId] = useState('');
  const [trainingQuality, setTrainingQuality] = useState(0);
  const [supervisionQuality, setSupervisionQuality] = useState(0);
  const [facilities, setFacilities] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [errors, setErrors] = useState<ReviewDraftErrors>({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const savingRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const selectedOrganization = organizations.find((item) => item.id === organizationId) ?? null;
  const feedbackLength = feedback.trim().length;

  const clearError = (field: keyof ReviewDraftErrors) => {
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (savingRef.current) return;

    setSuccessMessage(null);
    setSubmitError(null);

    const draft = {
      organizationId,
      trainingQuality,
      supervisionQuality,
      facilities,
      feedback,
    };
    const nextErrors = validateReviewDraft(draft);

    if (
      !nextErrors.organizationId &&
      existingReviews.some(
        (review) => review.source === 'session' && review.organizationId === organizationId,
      )
    ) {
      nextErrors.organizationId = 'You have already submitted a review for this organization.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    savingRef.current = true;
    setSaving(true);
    try {
      const created = await createOrganizationReview({ id: studentId }, draft);
      if (!mountedRef.current) return;
      onCreated(created);
      setOrganizationId('');
      setTrainingQuality(0);
      setSupervisionQuality(0);
      setFacilities(0);
      setFeedback('');
      setErrors({});
      setSuccessMessage(
        'Review added for this session. It is not saved to the server yet, so it will clear when you reload the page.',
      );
    } catch (error: unknown) {
      if (!mountedRef.current) return;
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : 'Your review could not be submitted. Check your connection and try again.',
      );
    } finally {
      savingRef.current = false;
      if (mountedRef.current) setSaving(false);
    }
  };

  return (
    <section
      id="review-form"
      aria-labelledby="review-form-heading"
      className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <header className="flex min-h-[56px] items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
        <h2
          id="review-form-heading"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-navy"
        >
          <Star aria-hidden="true" size={17} strokeWidth={1.75} className="shrink-0 text-emerald" />
          Write a review
        </h2>
      </header>

      <form onSubmit={handleSubmit} noValidate className="space-y-4 px-5 py-5">
        <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-slate-600">
          <Info aria-hidden="true" size={14} strokeWidth={1.75} className="mt-0.5 shrink-0" />
          <span>
            Organization options are sample data in this preview. Eligibility is not yet verified
            by the backend.
          </span>
        </div>

        <div>
          <label
            htmlFor="review-organization"
            className="mb-1.5 block text-[12px] font-semibold text-navy"
          >
            Organization
          </label>
          <select
            id="review-organization"
            value={organizationId}
            disabled={saving}
            onChange={(event) => {
              setOrganizationId(event.target.value);
              clearError('organizationId');
              setSubmitError(null);
              setSuccessMessage(null);
            }}
            aria-invalid={errors.organizationId ? true : undefined}
            aria-describedby={errors.organizationId ? 'review-organization-error' : undefined}
            className={`${errors.organizationId ? errorFieldClass : normalFieldClass} cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70`}
          >
            <option value="">Select an organization</option>
            {organizations.map((organization) => (
              <option key={organization.id} value={organization.id}>
                {organization.name}
              </option>
            ))}
          </select>
          {selectedOrganization && (
            <p className="mt-1.5 text-[11.5px] text-slate-500">
              Reviewing {selectedOrganization.name} · {selectedOrganization.industry} ·{' '}
              {selectedOrganization.location}
            </p>
          )}
          {errors.organizationId && (
            <FieldError id="review-organization-error" message={errors.organizationId} />
          )}
        </div>

        <div className="space-y-2">
          <RatingField
            name="trainingQuality"
            label="Training quality"
            value={trainingQuality}
            error={errors.trainingQuality}
            disabled={saving}
            onChange={(value) => {
              setTrainingQuality(value);
              clearError('trainingQuality');
              setSubmitError(null);
              setSuccessMessage(null);
            }}
          />
          <RatingField
            name="supervisionQuality"
            label="Supervision"
            value={supervisionQuality}
            error={errors.supervisionQuality}
            disabled={saving}
            onChange={(value) => {
              setSupervisionQuality(value);
              clearError('supervisionQuality');
              setSubmitError(null);
              setSuccessMessage(null);
            }}
          />
          <RatingField
            name="facilities"
            label="Facilities"
            value={facilities}
            error={errors.facilities}
            disabled={saving}
            onChange={(value) => {
              setFacilities(value);
              clearError('facilities');
              setSubmitError(null);
              setSuccessMessage(null);
            }}
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <label
              htmlFor="review-feedback"
              className="text-[12px] font-semibold text-navy"
            >
              Comments
            </label>
            <span className="text-[11px] tabular-nums text-slate-400">
              {feedbackLength}/{FEEDBACK_MAX_LENGTH}
            </span>
          </div>
          <textarea
            id="review-feedback"
            rows={4}
            value={feedback}
            maxLength={FEEDBACK_MAX_LENGTH}
            disabled={saving}
            onChange={(event) => {
              setFeedback(event.target.value);
              clearError('feedback');
              setSubmitError(null);
              setSuccessMessage(null);
            }}
            placeholder="Share your training experience"
            aria-invalid={errors.feedback ? true : undefined}
            aria-describedby={
              errors.feedback ? 'review-feedback-error' : 'review-feedback-hint'
            }
            className={`${
              errors.feedback ? errorFieldClass : normalFieldClass
            } h-auto min-h-[112px] resize-y py-3 leading-relaxed disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70`}
          />
          <p id="review-feedback-hint" className="mt-1.5 text-[11.5px] text-slate-500">
            Write at least {FEEDBACK_MIN_LENGTH} characters about your SIWES experience.
          </p>
          {errors.feedback && (
            <FieldError id="review-feedback-error" message={errors.feedback} />
          )}
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-red-700"
          >
            <AlertCircle aria-hidden="true" size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-lg border border-emerald/20 bg-emerald/10 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-emerald-deep"
          >
            <CheckCircle2 aria-hidden="true" size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          aria-busy={saving}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {saving ? (
            <>
              <Loader2 aria-hidden="true" size={15} strokeWidth={2} className="animate-spin" />
              Submitting review...
            </>
          ) : (
            <>
              <Check aria-hidden="true" size={16} strokeWidth={2} />
              Submit review
            </>
          )}
        </button>
      </form>
    </section>
  );
}
