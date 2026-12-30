import { FileText } from 'lucide-react';
import { OutlineButton, SectionCard } from './SectionCard';
import { getInitials } from '../../components/initials';
import { formatFullDate } from '../format';
import { APPLICATION_STATUS_META } from '../status';
import type { ApplicationRecord } from '../types';

type RecentApplicationsProps = {
  applications: ApplicationRecord[];
  onViewAll: () => void;
  onBrowseOpportunities: () => void;
};

const TILE_STYLES = [
  'bg-navy text-white',
  'bg-emerald text-white',
  'bg-slate-100 text-slate-500',
];

function sortNewestFirst(applications: ApplicationRecord[]): ApplicationRecord[] {
  return [...applications].sort(
    (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime(),
  );
}

export function RecentApplications({
  applications,
  onViewAll,
  onBrowseOpportunities,
}: RecentApplicationsProps) {
  const recent = sortNewestFirst(applications).slice(0, 5);

  return (
    <SectionCard
      icon={FileText}
      title="Recent applications"
      action={<OutlineButton onClick={onViewAll}>View all</OutlineButton>}
    >
      {recent.length === 0 ? (
        <div className="flex flex-col items-center px-5 py-8 text-center">
          <p className="text-[13px] font-semibold text-navy">No applications yet</p>
          <p className="mt-1 max-w-xs text-[12px] leading-relaxed text-slate-500">
            You have not submitted any applications. Browse opportunities to get started.
          </p>
          <OutlineButton onClick={onBrowseOpportunities} className="mt-3">
            Browse opportunities
          </OutlineButton>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {recent.map((application, index) => {
            const meta = APPLICATION_STATUS_META[application.status];
            return (
              <li key={application.id} className="flex items-center gap-3 px-5 py-3.5">
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold ${
                    TILE_STYLES[index % TILE_STYLES.length]
                  }`}
                >
                  {getInitials(application.organizationName)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-navy">
                    {application.opportunityTitle}
                  </p>
                  <p className="truncate text-[11.5px] text-slate-500">
                    {application.organizationName} · Applied {formatFullDate(application.submittedAt)}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${meta.badgeClassName}`}
                >
                  {meta.label}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </SectionCard>
  );
}
