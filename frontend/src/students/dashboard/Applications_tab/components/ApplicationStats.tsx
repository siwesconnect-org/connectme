import { Check, Clock, Star, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ApplicationStatus } from '../types';

type ApplicationStatsProps = {
  counts: Record<ApplicationStatus, number>;
};

type StatConfig = {
  status: ApplicationStatus;
  label: string;
  icon: LucideIcon;
  iconClassName: string;
  description: (count: number) => string;
};

const STAT_CONFIGS: StatConfig[] = [
  {
    status: 'pending',
    label: 'Pending',
    icon: Clock,
    iconClassName: 'text-slate-500',
    description: () => 'Awaiting organization review',
  },
  {
    status: 'shortlisted',
    label: 'Shortlisted',
    icon: Star,
    iconClassName: 'text-blue-500',
    description: () => 'Responding to your application',
  },
  {
    status: 'accepted',
    label: 'Accepted',
    icon: Check,
    iconClassName: 'text-emerald-deep',
    description: () => 'Placement confirmed',
  },
  {
    status: 'rejected',
    label: 'Rejected',
    icon: X,
    iconClassName: 'text-slate-500',
    description: (count) => (count === 0 ? 'No rejected applications' : 'Applications not successful'),
  },
];

export function ApplicationStats({ counts }: ApplicationStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {STAT_CONFIGS.map(({ status, label, icon: Icon, iconClassName, description }) => {
        const count = counts[status];
        return (
          <section
            key={status}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
          >
            <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-500">
              <Icon aria-hidden="true" size={13} strokeWidth={2} className={iconClassName} />
              {label}
            </p>
            <p className="mt-2 text-[26px] font-bold leading-none tracking-[-0.02em] text-navy">
              {count}
            </p>
            <p className="mt-2 text-[11px] leading-snug text-slate-400">{description(count)}</p>
          </section>
        );
      })}
    </div>
  );
}
