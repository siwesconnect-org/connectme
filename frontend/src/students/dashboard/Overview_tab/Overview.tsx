import { UserRound } from 'lucide-react';
import type { DashboardTabId } from '../components/dashboardTabs';
import { ApplicationSummary } from './components/ApplicationSummary';
import { NewOpportunities } from './components/NewOpportunities';
import { NotificationsActivity } from './components/NotificationsActivity';
import { OverviewError, OverviewSkeleton } from './components/OverviewStates';
import { ProfileCompletion } from './components/ProfileCompletion';
import { RecentApplications } from './components/RecentApplications';
import { RecommendedOrganizations } from './components/RecommendedOrganizations';
import { WelcomeBanner } from './components/WelcomeBanner';
import { useStudentOverview } from './useStudentOverview';
import type { StoredStudentProfileInput } from './types';

type OverviewProps = {
  profileInput: StoredStudentProfileInput;
  onNavigateTab: (tab: DashboardTabId) => void;
};

export function Overview({ profileInput, onNavigateTab }: OverviewProps) {
  const { status, data, error, retry } = useStudentOverview(profileInput);

  const goToOrganizations = () => onNavigateTab('organizations');
  const goToApplications = () => onNavigateTab('applications');
  const goToProfileCompletion = () => onNavigateTab('profile-completion');
  const goToNotifications = () => onNavigateTab('notifications');

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-emerald">
            Student Dashboard
          </p>
          <h1 className="mt-1 text-[26px] font-bold leading-tight tracking-[-0.025em] text-navy sm:text-[30px]">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Here&apos;s what&apos;s happening with your SIWES journey.
          </p>
        </div>
        <button
          type="button"
          onClick={goToProfileCompletion}
          className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-navy bg-white px-4 text-[13px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 sm:w-auto"
        >
          <UserRound aria-hidden="true" size={15} strokeWidth={1.75} />
          View Profile
        </button>
      </div>

      {status === 'loading' && <OverviewSkeleton />}

      {status === 'error' && (
        <OverviewError message={error ?? 'Something went wrong. Please try again.'} onRetry={retry} />
      )}

      {status === 'success' && data && (
        <>
          <WelcomeBanner
            profile={data.profile}
            profileCompletion={data.profileCompletion}
            onFindPlacement={goToOrganizations}
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.55fr_1fr]">
            <div className="min-w-0 space-y-5">
              <ApplicationSummary
                summary={data.applicationSummary}
                onBrowseOpportunities={goToOrganizations}
                onViewAllApplications={goToApplications}
              />

              <ProfileCompletion
                completion={data.profileCompletion}
                onEdit={goToProfileCompletion}
              />

              <RecentApplications
                applications={data.recentApplications}
                onViewAll={goToApplications}
                onBrowseOpportunities={goToOrganizations}
              />

              <NewOpportunities
                opportunities={data.newOpportunities}
                onBrowse={goToOrganizations}
                onViewOpportunity={goToOrganizations}
              />
            </div>

            <div className="min-w-0 space-y-5">
              <RecommendedOrganizations
                organizations={data.recommendedOrganizations}
                onViewOrganization={goToOrganizations}
              />

              <NotificationsActivity
                notifications={data.notifications}
                onViewAll={goToNotifications}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
