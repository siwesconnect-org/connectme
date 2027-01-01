type TabPlaceholderProps = {
  label: string;
  onBackToOverview: () => void;
};

/**
 * Shown for dashboard tabs that are not implemented yet.
 * Each tab is built in its own folder under `students/dashboard/`.
 */
export function TabPlaceholder({ label, onBackToOverview }: TabPlaceholderProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald">
        Student Dashboard
      </p>
      <h1 className="mt-2 text-[24px] font-bold tracking-[-0.02em] text-navy">{label}</h1>
      <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-slate-500">
        This section is not available yet. It will be added in a future update.
      </p>
      <button
        type="button"
        onClick={onBackToOverview}
        className="mt-5 inline-flex h-10 items-center justify-center rounded-lg border border-navy bg-white px-4 text-[13px] font-semibold text-navy transition-colors hover:bg-page"
      >
        Back to Overview
      </button>
    </section>
  );
}
