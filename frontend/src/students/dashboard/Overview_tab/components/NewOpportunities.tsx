import { Briefcase } from 'lucide-react';
import { OutlineButton, SectionCard } from './SectionCard';
import { formatDayMonth } from '../format';
import type { OpportunityRecord } from '../types';

type NewOpportunitiesProps = {
  opportunities: OpportunityRecord[];
  onBrowse: () => void;
  onViewOpportunity: (opportunity: OpportunityRecord) => void;
};

const TILE_STYLES = [
  'bg-slate-100 text-slate-500',
  'bg-emerald/10 text-emerald-deep',
];

export function NewOpportunities({
  opportunities,
  onBrowse,
  onViewOpportunity,
}: NewOpportunitiesProps) {
  return (
    <SectionCard
      icon={Briefcase}
      title="New opportunities"
      action={<OutlineButton onClick={onBrowse}>Browse</OutlineButton>}
    >
      {opportunities.length === 0 ? (
        <p className="px-5 py-8 text-center text-[12.5px] text-slate-500">
          No new opportunities right now. Check back soon.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {opportunities.map((opportunity, index) => (
            <li key={opportunity.id} className="flex items-center gap-3 px-5 py-3.5">
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  TILE_STYLES[index % TILE_STYLES.length]
                }`}
              >
                <Briefcase size={16} strokeWidth={1.75} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-navy">{opportunity.title}</p>
                <p className="truncate text-[11.5px] text-slate-500">
                  {opportunity.organizationName} · {opportunity.location} · Deadline{' '}
                  {formatDayMonth(opportunity.deadline)}
                </p>
              </div>
              <OutlineButton
                onClick={() => onViewOpportunity(opportunity)}
                ariaLabel={`View ${opportunity.title}`}
                className="h-8 px-3 text-[12px]"
              >
                View
              </OutlineButton>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
