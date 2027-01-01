import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { DashboardTabId } from '../components/dashboardTabs';
import { ApplicationDetails } from './components/ApplicationDetails';
import { ApplicationDetailsModal } from './components/ApplicationDetailsModal';
import { ApplicationList } from './components/ApplicationList';
import { ApplicationStats } from './components/ApplicationStats';
import { ApplicationsError, ApplicationsSkeleton } from './components/ApplicationsStates';
import { useStudentApplications } from './useStudentApplications';
import type { ApplicationStatus, ApplicationStatusFilter } from './types';

type ApplicationsProps = {
  studentId: string;
  onNavigateTab: (tab: DashboardTabId) => void;
};

function emptyCounts(): Record<ApplicationStatus, number> {
  return { pending: 0, shortlisted: 0, accepted: 0, rejected: 0 };
}

export function Applications({ studentId, onNavigateTab }: ApplicationsProps) {
  const input = useMemo(() => ({ studentId }), [studentId]);
  const { status, applications, error, retry } = useStudentApplications(input);

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatusFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [fullDetailsOpen, setFullDetailsOpen] = useState(false);

  const counts = useMemo(() => {
    const next = emptyCounts();
    for (const application of applications) {
      next[application.status] += 1;
    }
    return next;
  }, [applications]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return applications.filter((application) => {
      if (statusFilter !== 'all' && application.status !== statusFilter) return false;
      if (!term) return true;
      return (
        application.opportunityTitle.toLowerCase().includes(term) ||
        application.organizationName.toLowerCase().includes(term)
      );
    });
  }, [applications, query, statusFilter]);

  const selectedApplication =
    filtered.find((application) => application.id === selectedId) ?? filtered[0] ?? null;

  const handleClearFilters = () => {
    setQuery('');
    setStatusFilter('all');
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-emerald-deep">
          Student Dashboard
        </p>
        <h1 className="mt-1 text-[26px] font-bold leading-tight tracking-[-0.025em] text-navy sm:text-[30px]">
          My Applications
        </h1>
        <p className="mt-1 text-[13px] text-slate-500">
          Track your applications and organization responses.
        </p>
      </div>

      <button
        type="button"
        onClick={() => onNavigateTab('organizations')}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
      >
        <Search aria-hidden="true" size={16} strokeWidth={2} />
        Find a Placement
      </button>

      {status === 'loading' && <ApplicationsSkeleton />}

      {status === 'error' && (
        <ApplicationsError message={error ?? 'Something went wrong. Please try again.'} onRetry={retry} />
      )}

      {status === 'success' && (
        <>
          <ApplicationStats counts={counts} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_1fr] lg:items-start">
            <div className="min-w-0">
              <ApplicationList
                applications={filtered}
                totalCount={applications.length}
                query={query}
                onQueryChange={setQuery}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                selectedId={selectedApplication?.id ?? null}
                onSelect={setSelectedId}
                onClearFilters={handleClearFilters}
              />
            </div>

            <div className="min-w-0">
              <ApplicationDetails
                application={selectedApplication}
                onMessageOrganization={() => onNavigateTab('messages')}
                onViewFullDetails={() => setFullDetailsOpen(true)}
              />
            </div>
          </div>

          {fullDetailsOpen && selectedApplication && (
            <ApplicationDetailsModal
              application={selectedApplication}
              onClose={() => setFullDetailsOpen(false)}
            />
          )}
        </>
      )}
    </div>
  );
}
