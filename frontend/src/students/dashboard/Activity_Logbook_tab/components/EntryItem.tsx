import { useState } from 'react';
import { CalendarDays, ChevronDown, MessageSquareQuote } from 'lucide-react';
import { formatDateParts, formatLongDate, formatTimestampDate } from '../format';
import type { ActivityLogbookEntry } from '../types';

type EntryItemProps = {
  entry: ActivityLogbookEntry;
};

const ENTRY_TYPE_LABEL = { daily: 'Daily', weekly: 'Weekly' } as const;

export function EntryItem({ entry }: EntryItemProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const parts = formatDateParts(entry.activityDate);
  const feedback = entry.supervisorFeedback;
  const detailsId = `logbook-entry-details-${entry.id}`;

  return (
    <li className="px-5 py-4">
      <article className="flex items-start gap-3.5 sm:gap-5">
        <div className="w-[58px] shrink-0 text-center sm:w-[68px]">
          <p className="text-[22px] font-bold leading-none tracking-[-0.02em] text-navy">
            {parts?.day ?? '–'}
          </p>
          <p className="mt-1.5 text-[11px] font-medium leading-tight text-slate-500">
            {parts?.monthYear ?? 'Date unknown'}
          </p>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-[14px] font-bold leading-snug tracking-[-0.01em] text-navy sm:text-[15px]">
              {entry.title}
            </h3>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] ${
                entry.entryType === 'weekly'
                  ? 'bg-navy/10 text-navy'
                  : 'bg-emerald/10 text-emerald-deep'
              }`}
            >
              {ENTRY_TYPE_LABEL[entry.entryType]}
            </span>
          </div>

          <p className="mt-1.5 whitespace-pre-line break-words text-[13px] leading-relaxed text-slate-600">
            {entry.tasksPerformed}
          </p>

          {entry.skillsAcquired.length > 0 && (
            <ul aria-label="Skills acquired" className="mt-2.5 flex flex-wrap gap-1.5">
              {entry.skillsAcquired.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-[11.5px] font-medium text-navy"
                >
                  {skill}
                </li>
              ))}
            </ul>
          )}

          {feedback ? (
            <div className="mt-3 rounded-lg border border-emerald/15 bg-emerald/10 px-3.5 py-2.5">
              <p className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-emerald-deep">
                <MessageSquareQuote aria-hidden="true" size={13} strokeWidth={2} />
                Supervisor feedback
                {feedback.providedAt && (
                  <span className="font-medium normal-case tracking-normal text-emerald-deep/80">
                    · {formatTimestampDate(feedback.providedAt)}
                  </span>
                )}
              </p>
              <p className="mt-1 whitespace-pre-line break-words text-[12.5px] leading-relaxed text-emerald-deep">
                {feedback.text}
              </p>
              {feedback.supervisorName && (
                <p className="mt-1 text-[11.5px] font-medium text-emerald-deep/80">
                  {feedback.supervisorName}
                </p>
              )}
            </div>
          ) : (
            <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[12px] font-medium text-slate-500">
              Awaiting supervisor feedback
            </p>
          )}

          <div className="mt-3">
            <button
              type="button"
              onClick={() => setDetailsOpen((open) => !open)}
              aria-expanded={detailsOpen}
              aria-controls={detailsId}
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-navy transition-colors hover:text-emerald-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
            >
              {detailsOpen ? 'Hide details' : 'View details'}
              <ChevronDown
                aria-hidden="true"
                size={14}
                strokeWidth={2}
                className={`transition-transform ${detailsOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {detailsOpen && (
              <dl
                id={detailsId}
                className="mt-2.5 grid grid-cols-1 gap-x-5 gap-y-2 rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-3 text-[12px] sm:grid-cols-2"
              >
                <div>
                  <dt className="font-semibold uppercase tracking-[0.08em] text-slate-400 text-[10px]">
                    Reporting period
                  </dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 text-slate-600">
                    <CalendarDays aria-hidden="true" size={13} strokeWidth={1.75} className="shrink-0 text-slate-400" />
                    {entry.reportingPeriod || formatLongDate(entry.activityDate)}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-[0.08em] text-slate-400 text-[10px]">
                    Entry type
                  </dt>
                  <dd className="mt-0.5 text-slate-600">{ENTRY_TYPE_LABEL[entry.entryType]} entry</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-[0.08em] text-slate-400 text-[10px]">
                    Submission status
                  </dt>
                  <dd className="mt-0.5 text-slate-600">
                    {entry.status === 'reviewed' ? 'Feedback received' : 'Submitted'}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-[0.08em] text-slate-400 text-[10px]">
                    Recorded on
                  </dt>
                  <dd className="mt-0.5 text-slate-600">{formatTimestampDate(entry.createdAt)}</dd>
                </div>
              </dl>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}
