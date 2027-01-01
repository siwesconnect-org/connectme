import { BookOpen, Building2 } from 'lucide-react';
import { SectionCard } from './SectionCard';
import { getInitials } from '../../components/initials';
import type { OrganizationRecord } from '../types';

type RecommendedOrganizationsProps = {
  organizations: OrganizationRecord[];
  onViewOrganization: (organization: OrganizationRecord) => void;
};

const TILE_STYLES = [
  'bg-navy text-white',
  'bg-emerald text-white',
  'bg-slate-100 text-slate-500',
];

export function RecommendedOrganizations({
  organizations,
  onViewOrganization,
}: RecommendedOrganizationsProps) {
  return (
    <SectionCard icon={Building2} title="Recommended organizations">
      {organizations.length === 0 ? (
        <p className="px-5 py-8 text-center text-[12.5px] text-slate-500">
          No recommended organizations yet. Complete your profile to get better matches.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {organizations.map((organization, index) => (
            <li key={organization.id} className="flex items-center gap-3 px-5 py-3.5">
              {organization.logoUrl ? (
                <img
                  src={organization.logoUrl}
                  alt=""
                  className="h-10 w-10 shrink-0 rounded-lg object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${
                    TILE_STYLES[index % TILE_STYLES.length]
                  }`}
                >
                  {getInitials(organization.name)}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-navy">{organization.name}</p>
                <p className="truncate text-[11.5px] text-slate-500">
                  {organization.industry} · {organization.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onViewOrganization(organization)}
                aria-label={`View ${organization.name}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-navy/30 hover:text-navy"
              >
                <BookOpen aria-hidden="true" size={15} strokeWidth={1.75} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
