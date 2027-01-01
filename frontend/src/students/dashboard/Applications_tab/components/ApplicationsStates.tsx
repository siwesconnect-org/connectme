import { AlertCircle, RefreshCw } from 'lucide-react';

export function ApplicationsSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading applications">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-[104px] animate-pulse rounded-xl border border-slate-200 bg-white"
          />
        ))}
      </div>
      <div className="h-[380px] animate-pulse rounded-xl border border-slate-200 bg-white" />
    </div>
  );
}

export function ApplicationsError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <section
      role="alert"
      className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
        <AlertCircle aria-hidden="true" size={20} strokeWidth={1.75} />
      </span>
      <h2 className="mt-3 text-[16px] font-semibold text-navy">We could not load your applications</h2>
      <p className="mx-auto mt-1 max-w-md text-[13px] leading-relaxed text-slate-500">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-navy bg-white px-4 text-[13px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
      >
        <RefreshCw aria-hidden="true" size={15} strokeWidth={1.75} />
        Try again
      </button>
    </section>
  );
}
