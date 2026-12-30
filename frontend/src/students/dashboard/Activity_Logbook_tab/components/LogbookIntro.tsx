import { PenLine } from 'lucide-react';

type LogbookIntroProps = {
  onNewEntry: () => void;
};

export function LogbookIntro({ onNewEntry }: LogbookIntroProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-emerald">
          Student Dashboard
        </p>
        <h1 className="mt-1 text-[26px] font-bold leading-tight tracking-[-0.025em] text-navy sm:text-[30px]">
          Activity Logbook
        </h1>
        <p className="mt-1 max-w-md text-[13px] leading-relaxed text-slate-500">
          Record your daily or weekly SIWES activities and supervisor feedback.
        </p>
      </div>
      <button
        type="button"
        onClick={onNewEntry}
        className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-navy px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 sm:w-auto"
      >
        <PenLine aria-hidden="true" size={15} strokeWidth={1.75} />
        New entry
      </button>
    </div>
  );
}
