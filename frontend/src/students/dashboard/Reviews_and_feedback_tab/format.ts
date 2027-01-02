import type { OrganizationReview, ReviewRating } from './types';

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/** Converts a numeric value to a valid rating (1–5), or `null` when invalid. */
export function parseRating(value: number): ReviewRating | null {
  if (!Number.isInteger(value) || value < 1 || value > 5) return null;
  return value as ReviewRating;
}

function parseReviewDate(value: unknown): Date | null {
  if (typeof value !== 'string' || !value.trim()) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** "12 Dec 2026" from an ISO timestamp; empty string when missing or invalid. */
export function formatReviewDate(value: string | null | undefined): string {
  const date = parseReviewDate(value);
  if (!date) return '';
  return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
}

/** Valid ISO timestamp for a `<time dateTime>` attribute, or empty string when invalid. */
export function formatReviewDateTime(value: string | null | undefined): string {
  const date = parseReviewDate(value);
  return date ? date.toISOString() : '';
}

/** Newest submission first; missing or malformed dates sort after valid dates. */
export function sortReviewsNewestFirst(reviews: OrganizationReview[]): OrganizationReview[] {
  return [...reviews].sort((a, b) => {
    const aDate = parseReviewDate(a.createdAt);
    const bDate = parseReviewDate(b.createdAt);
    if (aDate && bDate) {
      return bDate.getTime() - aDate.getTime();
    }
    if (aDate) return -1;
    if (bDate) return 1;
    return 0;
  });
}
