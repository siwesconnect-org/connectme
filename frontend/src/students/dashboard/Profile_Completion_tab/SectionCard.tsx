import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export type SectionBadgeTone = 'complete' | 'pending' | 'incomplete';

const BADGE_CLASSES: Record<SectionBadgeTone, string> = {
  complete: 'bg-emerald/10 text-emerald-deep',
  pending: 'bg-slate-100 text-ink-secondary',
  incomplete: 'bg-amber-50 text-status-warning-dark',
};

type SectionCardProps = {
  title: string;
  icon: LucideIcon;
  badgeLabel: string;
  badgeTone: SectionBadgeTone;
  onEdit: () => void;
  children: ReactNode;
};

export function SectionCard({
  title,
  icon: Icon,
  badgeLabel,
  badgeTone,
  onEdit,
  children,
}: SectionCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-divider bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <Icon aria-hidden="true" size={17} strokeWidth={1.7} className="shrink-0 text-emerald-deep" />
          <h3 className="truncate text-[15px] font-semibold leading-tight text-oxford">{title}</h3>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-semibold leading-none ${BADGE_CLASSES[badgeTone]}`}
        >
          {badgeLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="min-w-0 flex-1 text-[12.5px] leading-relaxed">{children}</div>
        <button
          type="button"
          onClick={onEdit}
          className="mt-4 h-10 w-full rounded-lg border border-oxford bg-white px-4 text-[12.5px] font-semibold text-oxford transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
        >
          Edit section
        </button>
      </div>
    </article>
  );
}
