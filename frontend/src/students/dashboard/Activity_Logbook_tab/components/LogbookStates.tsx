import { AlertCircle, BookOpen, PenLine, RefreshCw } from 'lucide-react';

export function PreviousEntriesSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
      aria-busy="true"
      aria-label="Loading previous entries"
    >
      <div className="flex min-h-[56px] items-center gap-2.5 border-b border-slate-100 px-5 py-3">
        <span className="h-4 w-4 animate-pulse rounded bg-slate-100" />
        <span className="h-3.5 w-36 animate-pulse rounded bg-slate-100" />
      </div>
      <ul className="divide-y divide-slate-100">
        {[0, 1, 2].map((index) => (
          <li key={index} className="flex items-start gap-4 px-5 py-4">
            <div className="w-[58px] shrink-0 space-y-1.5">
              <span className="mx-auto block h-5 w-8 animate-pulse rounded bg-slate-100" />
              <span className="mx-auto block h-2.5 w-12 animate-pulse rounded bg-slate-100" />
            </div>
            <div className="flex-1 space-y-2">
              <span className="block h-3.5 w-1/2 animate-pulse rounded bg-slate-100" />
              <span className="block h-3 w-full animate-pulse rounded bg-slate-100" />
              <span className="block h-3 w-3/4 animate-pulse rounded bg-slate-100" />
              <div className="flex gap-1.5 pt-1">
                <span className="h-5 w-20 animate-pulse rounded-md bg-slate-100" />
                <span className="h-5 w-16 animate-pulse rounded-md bg-slate-100" />
              </div>
              <span className="block h-10 w-full animate-pulse rounded-lg bg-slate-100" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PreviousEntriesError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div role="alert" className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex min-h-[56px] items-center gap-2.5 border-b border-slate-100 px-5 py-3">
        <BookOpen aria-hidden="true" size={17} strokeWidth={1.75} className="shrink-0 text-emerald" />
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-navy">Previous entries</h2>
      </div>
      <div className="flex flex-col items-center px-6 py-10 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertCircle aria-hidden="true" size={20} strokeWidth={1.75} />
        </span>
        <h3 className="mt-3 text-[15px] font-semibold text-navy">
          We could not load your previous entries
        </h3>
        <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-slate-500">{message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-navy bg-white px-4 text-[13px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
        >
          <RefreshCw aria-hidden="true" size={15} strokeWidth={1.75} />
          Try again
        </button>
      </div>
    </div>
  );
}

export function PreviousEntriesEmpty({ onNewEntry }: { onNewEntry: () => void }) {
  return (
    <div className="flex flex-col items-center px-6 py-10 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald/10 text-emerald-deep">
        <BookOpen aria-hidden="true" size={20} strokeWidth={1.75} />
      </span>
      <h3 className="mt-3 text-[15px] font-semibold text-navy">No logbook entries yet</h3>
      <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-slate-500">
        Record your first daily or weekly activity to start tracking your SIWES progress.
      </p>
      <button
        type="button"
        onClick={onNewEntry}
        className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-navy px-4 text-[13px] font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
      >
        <PenLine aria-hidden="true" size={14} strokeWidth={1.75} />
        New entry
      </button>
    </div>
  );
}
