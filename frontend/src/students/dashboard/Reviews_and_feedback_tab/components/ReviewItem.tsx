import { useState } from 'react';
import { Star } from 'lucide-react';
import { formatReviewDate, formatReviewDateTime } from '../format';
import type { OrganizationReview, ReviewRating } from '../types';

type ReviewItemProps = {
  review: OrganizationReview;
};

const COLLAPSED_LENGTH = 180;

function RatingStars({ value }: { value: ReviewRating }) {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={13}
          strokeWidth={1.75}
          className={star <= value ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}
        />
      ))}
    </span>
  );
}

function RatingRow({ label, value }: { label: string; value: ReviewRating }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-[12px] text-slate-500">{label}</dt>
      <dd className="flex items-center gap-2">
        <span className="sr-only">{`${label}: ${value} out of 5`}</span>
        <RatingStars value={value} />
        <span aria-hidden="true" className="w-7 text-right text-[11.5px] font-semibold text-navy">
          {value}/5
        </span>
      </dd>
    </div>
  );
}

export function ReviewItem({ review }: ReviewItemProps) {
  const [expanded, setExpanded] = useState(false);
  const isSample = review.source === 'fixture';
  const isLong = review.feedback.length > COLLAPSED_LENGTH;
  const feedbackId = `review-feedback-${review.id}`;
  const date = formatReviewDate(review.createdAt);
  const dateTime = formatReviewDateTime(review.createdAt);

  return (
    <li className="px-5 py-4">
      <article>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="break-words text-[14px] font-bold leading-snug tracking-[-0.01em] text-navy">
              {review.organizationName}
            </h3>
            <p className="mt-0.5 break-words text-[11.5px] text-slate-500">
              {review.organizationIndustry} · {review.organizationLocation}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {isSample ? (
                <span className="rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-600">
                  Sample record
                </span>
              ) : (
                <span className="rounded-full bg-emerald/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-emerald-deep">
                  Submitted
                </span>
              )}
            </div>
          </div>
          {date && dateTime && (
            <time
              dateTime={dateTime}
              className="shrink-0 pt-0.5 text-[11.5px] text-slate-400"
            >
              {date}
            </time>
          )}
        </div>

        <dl className="mt-3 space-y-1">
          <RatingRow label="Training quality" value={review.trainingQuality} />
          <RatingRow label="Supervision" value={review.supervisionQuality} />
          <RatingRow label="Facilities" value={review.facilities} />
        </dl>

        <p
          id={feedbackId}
          className={`mt-3 whitespace-pre-line break-words text-[13px] leading-relaxed text-slate-600 ${
            isLong && !expanded ? 'line-clamp-3' : ''
          }`}
        >
          {review.feedback}
        </p>
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            aria-expanded={expanded}
            aria-controls={feedbackId}
            className="mt-1.5 rounded-sm text-[12px] font-semibold text-navy transition-colors hover:text-emerald-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </article>
    </li>
  );
}
