import type { ActivityLogbookEntry, LogbookEntryType } from './types';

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

const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** Parses a `YYYY-MM-DD` value as a local calendar date (no timezone shift). */
export function parseIsoDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

/** Today's local date as `YYYY-MM-DD`. */
export function todayIso(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** Date block values for the entry list, e.g. { day: '16', monthYear: 'Dec 2026' }. */
export function formatDateParts(value: string): { day: string; monthYear: string } | null {
  const date = parseIsoDate(value);
  if (!date) return null;
  return {
    day: String(date.getDate()),
    monthYear: `${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`,
  };
}

/** "16 December 2026" */
export function formatLongDate(value: string): string {
  const date = parseIsoDate(value);
  if (!date) return '';
  return `${date.getDate()} ${MONTHS_LONG[date.getMonth()]} ${date.getFullYear()}`;
}

function formatShortDay(date: Date): string {
  return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;
}

function startOfWeek(date: Date): Date {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const weekday = (copy.getDay() + 6) % 7; // Monday = 0
  copy.setDate(copy.getDate() - weekday);
  return copy;
}

/** Human-readable reporting period for the entry type and activity date. */
export function formatReportingPeriod(entryType: LogbookEntryType, activityDate: string): string {
  const date = parseIsoDate(activityDate);
  if (!date) return '';
  if (entryType === 'daily') return formatLongDate(activityDate);

  const start = startOfWeek(date);
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  const sameYear = start.getFullYear() === end.getFullYear();

  if (sameMonth) {
    return `Week of ${start.getDate()}–${end.getDate()} ${MONTHS_SHORT[end.getMonth()]} ${end.getFullYear()}`;
  }
  if (sameYear) {
    return `Week of ${start.getDate()} ${MONTHS_SHORT[start.getMonth()]} – ${formatShortDay(end)} ${end.getFullYear()}`;
  }
  return `Week of ${formatShortDay(start)} ${start.getFullYear()} – ${formatShortDay(end)} ${end.getFullYear()}`;
}

/** "17 Dec 2026" from an ISO timestamp. */
export function formatTimestampDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
}

/** Derives a short heading from the tasks text when no title is supplied. */
export function deriveEntryTitle(tasksPerformed: string): string {
  const firstLine = tasksPerformed.trim().split(/\r?\n|(?<=[.!?])\s+/)[0] ?? '';
  const cleaned = firstLine.replace(/[.!?]+$/, '').trim();
  if (!cleaned) return 'Logbook entry';
  if (cleaned.length <= 56) return cleaned;
  const cut = cleaned.slice(0, 56);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 20 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

/** Newest activity date first; ties fall back to creation time. */
export function sortEntriesNewestFirst(entries: ActivityLogbookEntry[]): ActivityLogbookEntry[] {
  return [...entries].sort((a, b) => {
    const byDate = b.activityDate.localeCompare(a.activityDate);
    if (byDate !== 0) return byDate;
    return b.createdAt.localeCompare(a.createdAt);
  });
}
