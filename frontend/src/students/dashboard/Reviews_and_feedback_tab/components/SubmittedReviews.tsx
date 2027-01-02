import { FileText, Info, Star } from 'lucide-react';
import type { OrganizationReview } from '../types';
import { ReviewItem } from './ReviewItem';

type SubmittedReviewsProps = {
  reviews: OrganizationReview[];
  onWriteReview: () => void;
};

export function SubmittedReviews({ reviews, onWriteReview }: SubmittedReviewsProps) {
  const submittedCount = reviews.filter((review) => review.source === 'session').length;
  const sampleCount = reviews.filter((review) => review.source === 'fixture').length;

  const note = sampleCount > 0
    ? 'Sample records are marked and were not submitted by you. Reviews you add here are kept for this browser session only.'
    : 'Reviews you add here are kept for this browser session only.';

  return (
    <section
      aria-labelledby="submitted-reviews-heading"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <header className="flex min-h-[56px] items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
        <h2
          id="submitted-reviews-heading"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-navy"
        >
          <FileText aria-hidden="true" size={17} strokeWidth={1.75} className="shrink-0 text-emerald" />
          Submitted feedback
        </h2>
        {reviews.length > 0 && (
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
            {submittedCount > 0 && (
              <span className="rounded-full bg-emerald/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-deep">
                {submittedCount} {submittedCount === 1 ? 'review' : 'reviews'} submitted
              </span>
            )}
            {sampleCount > 0 && (
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                {sampleCount} sample {sampleCount === 1 ? 'record' : 'records'}
              </span>
            )}
          </div>
        )}
      </header>

      {reviews.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-10 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald/10 text-emerald-deep">
            <Star aria-hidden="true" size={20} strokeWidth={1.75} />
          </span>
          <h3 className="mt-3 text-[15px] font-semibold text-navy">No reviews yet</h3>
          <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-slate-500">
            Share your SIWES experience at an organization to help other students choose a
            placement.
          </p>
          <button
            type="button"
            onClick={onWriteReview}
            className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-navy px-4 text-[13px] font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
          >
            Write a review
          </button>
        </div>
      ) : (
        <>
          <ul aria-label="Submitted reviews" className="divide-y divide-slate-100">
            {reviews.map((review) => (
              <ReviewItem key={review.id} review={review} />
            ))}
          </ul>
          <p className="flex items-start gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3 text-[11.5px] leading-relaxed text-slate-500">
            <Info aria-hidden="true" size={14} strokeWidth={1.75} className="mt-0.5 shrink-0" />
            <span>{note}</span>
          </p>
        </>
      )}
    </section>
  );
}
