import { BookOpen } from 'lucide-react';
import type { ActivityLogbookEntry } from '../types';
import { EntryItem } from './EntryItem';
import {
  PreviousEntriesEmpty,
  PreviousEntriesError,
  PreviousEntriesSkeleton,
} from './LogbookStates';

type PreviousEntriesProps = {
  status: 'loading' | 'success' | 'error';
  entries: ActivityLogbookEntry[];
  error: string | null;
  onRetry: () => void;
  onNewEntry: () => void;
};

export function PreviousEntries({
  status,
  entries,
  error,
  onRetry,
  onNewEntry,
}: PreviousEntriesProps) {
  if (status === 'loading') return <PreviousEntriesSkeleton />;
  if (status === 'error') {
    return (
      <PreviousEntriesError
        message={error ?? 'Something went wrong. Please try again.'}
        onRetry={onRetry}
      />
    );
  }

  return (
    <section
      aria-labelledby="previous-entries-heading"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <header className="flex min-h-[56px] items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
        <h2
          id="previous-entries-heading"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-navy"
        >
          <BookOpen aria-hidden="true" size={17} strokeWidth={1.75} className="shrink-0 text-emerald" />
          Previous entries
        </h2>
        {entries.length > 0 && (
          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
            {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
          </span>
        )}
      </header>

      {entries.length === 0 ? (
        <PreviousEntriesEmpty onNewEntry={onNewEntry} />
      ) : (
        <ul aria-label="Previous logbook entries" className="divide-y divide-slate-100">
          {entries.map((entry) => (
            <EntryItem key={entry.id} entry={entry} />
          ))}
        </ul>
      )}
    </section>
  );
}
