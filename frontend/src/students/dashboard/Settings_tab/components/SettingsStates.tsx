import { AlertCircle, RefreshCw } from 'lucide-react';

function SkeletonCard({ rows = 3 }: { rows?: number }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex h-[56px] items-center gap-2.5 border-b border-slate-100 px-5">
        <span className="h-4 w-4 animate-pulse rounded bg-slate-100" />
        <span className="h-3.5 w-36 animate-pulse rounded bg-slate-100" />
      </div>
      <div className="space-y-4 px-5 py-5">
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="space-y-1.5">
            <span className="block h-3 w-24 animate-pulse rounded bg-slate-100" />
            <span className="block h-11 w-full animate-pulse rounded-lg bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Skeleton layout that mirrors the Settings cards to limit layout shift. */
export function SettingsSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading settings">
      <SkeletonCard rows={3} />
      <SkeletonCard rows={2} />
      <SkeletonCard rows={3} />
      <SkeletonCard rows={1} />
    </div>
  );
}

export function SettingsError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <section
      role="alert"
      className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
        <AlertCircle aria-hidden="true" size={20} strokeWidth={1.75} />
      </span>
      <h2 className="mt-3 text-[16px] font-semibold text-navy">We could not load your settings</h2>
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
