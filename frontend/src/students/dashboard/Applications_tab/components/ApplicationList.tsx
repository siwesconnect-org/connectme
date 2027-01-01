import { ChevronDown, Search } from 'lucide-react';
import { getInitials } from '../../components/initials';
import { formatFullDate } from '../format';
import {
  APPLICATION_STATUS_OPTIONS,
} from '../status';
import type { ApplicationStatusFilter, StudentApplication } from '../types';
import { StatusBadge } from './StatusBadge';

type ApplicationListProps = {
  applications: StudentApplication[];
  totalCount: number;
  query: string;
  onQueryChange: (value: string) => void;
  statusFilter: ApplicationStatusFilter;
  onStatusFilterChange: (value: ApplicationStatusFilter) => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onClearFilters: () => void;
};

const TILE_STYLES = [
  'bg-navy text-white',
  'bg-emerald text-white',
  'bg-slate-100 text-slate-600',
];

function tileStyleFor(name: string): string {
  let hash = 0;
  for (let index = 0; index < name.length; index += 1) {
    hash = (hash + name.charCodeAt(index)) % TILE_STYLES.length;
  }
  return TILE_STYLES[hash];
}

export function ApplicationList({
  applications,
  totalCount,
  query,
  onQueryChange,
  statusFilter,
  onStatusFilterChange,
  selectedId,
  onSelect,
  onClearFilters,
}: ApplicationListProps) {
  const hasFilters = query.trim() !== '' || statusFilter !== 'all';

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="space-y-2.5 border-b border-slate-100 p-4">
        <div className="relative">
          <Search
            aria-hidden="true"
            size={15}
            strokeWidth={1.75}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search applications"
            aria-label="Search applications"
            className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3.5 text-[13px] text-navy placeholder:text-slate-400 transition-colors focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald/20"
          />
        </div>
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(event) => onStatusFilterChange(event.target.value as ApplicationStatusFilter)}
            aria-label="Filter applications by status"
            className="h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white pl-3.5 pr-9 text-[13px] text-navy transition-colors focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald/20"
          >
            <option value="all">All statuses</option>
            {APPLICATION_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            size={16}
            strokeWidth={2}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="px-5 py-10 text-center">
          <p className="text-[13.5px] font-semibold text-navy">
            {totalCount === 0 ? 'No applications yet' : 'No matching applications'}
          </p>
          <p className="mx-auto mt-1 max-w-xs text-[12px] leading-relaxed text-slate-500">
            {totalCount === 0
              ? 'You have not submitted any applications. Find a placement to get started.'
              : 'Try a different search term or status.'}
          </p>
          {totalCount > 0 && hasFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-3 inline-flex h-9 items-center justify-center rounded-lg border border-navy/80 bg-white px-3.5 text-[12.5px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {applications.map((application) => {
            const selected = application.id === selectedId;
            return (
              <li
                key={application.id}
                className={`px-4 py-4 transition-colors ${selected ? 'bg-slate-50' : 'bg-white'}`}
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[12px] font-bold ${tileStyleFor(
                      application.organizationName,
                    )}`}
                  >
                    {getInitials(application.organizationName)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-bold leading-snug text-navy">
                      {application.opportunityTitle}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {application.organizationName} · Applied {formatFullDate(application.submittedAt)}
                    </p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <StatusBadge status={application.status} />
                      <button
                        type="button"
                        onClick={() => onSelect(application.id)}
                        aria-pressed={selected}
                        aria-label={`View details for ${application.opportunityTitle}`}
                        className={`inline-flex h-8 items-center justify-center rounded-lg border px-3.5 text-[12.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 ${
                          selected
                            ? 'border-navy bg-navy text-white'
                            : 'border-navy/80 bg-white text-navy hover:bg-page'
                        }`}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
