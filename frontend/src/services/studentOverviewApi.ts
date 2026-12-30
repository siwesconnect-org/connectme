/**
 * Student Dashboard Overview data boundary.
 *
 * IMPORTANT: Backend dashboard endpoints do not exist yet. Until they do, this
 * module resolves an async DEVELOPMENT FIXTURE so the Overview UI is fully
 * functional. The fixture is not live account data.
 *
 * When the backend is ready, replace the body of `fetchStudentOverview` with a
 * call through `apiRequest` (from `./api`) and map the response to
 * `StudentOverviewData`. No Overview component needs to change.
 */
import type {
  ApplicationRecord,
  ApplicationStatusCounts,
  ApplicationSummaryData,
  NotificationRecord,
  OpportunityRecord,
  OrganizationRecord,
  ProfileCompletionData,
  StudentOverviewData,
  StudentOverviewProfile,
  StoredStudentProfileInput,
} from '../students/dashboard/Overview_tab/types';

/** Indicates the Overview is currently backed by local development fixtures. */
export const STUDENT_OVERVIEW_USES_DEV_FIXTURE = true;

const FIXTURE_DELAY_MS = 450;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function stringField(profile: Record<string, unknown> | null, key: string): string {
  const value = profile?.[key];
  return typeof value === 'string' ? value.trim() : '';
}

function buildProfile(input: StoredStudentProfileInput): StudentOverviewProfile {
  const profile = input.profile ?? {};
  const fullName = stringField(profile, 'full_name') || 'Student';
  const avatar = stringField(profile, 'avatar_url') || stringField(profile, 'profile_photo_url');
  return {
    id: input.id,
    fullName,
    email: input.email,
    avatarUrl: avatar || null,
    course: stringField(profile, 'area_of_study') || 'Course not set',
    academicLevel: stringField(profile, 'academic_level') || 'Student',
    institution: stringField(profile, 'institution') || 'Institution not set',
  };
}

/* -------------------------------------------------------------------------- */
/* Development fixtures (replace when backend endpoints are available)        */
/* -------------------------------------------------------------------------- */

function fixtureApplicationSummary(): ApplicationSummaryData {
  const statusCounts: ApplicationStatusCounts = {
    pending: 2,
    under_review: 0,
    shortlisted: 1,
    accepted: 1,
    rejected: 1,
  };
  const totalSubmitted = Object.values(statusCounts).reduce((sum, count) => sum + count, 0);
  return { totalSubmitted, statusCounts };
}

function fixtureRecentApplications(): ApplicationRecord[] {
  return [
    {
      id: 'fixture-app-1',
      opportunityId: 'fixture-opp-1',
      opportunityTitle: 'Frontend Developer Intern',
      organizationName: 'Kestrel Systems Hub',
      submittedAt: '2026-12-10T09:00:00.000Z',
      status: 'shortlisted',
    },
    {
      id: 'fixture-app-2',
      opportunityId: 'fixture-opp-2',
      opportunityTitle: 'Engineering Placement Student',
      organizationName: 'Apex Grid Engineering',
      submittedAt: '2026-12-08T09:00:00.000Z',
      status: 'pending',
    },
    {
      id: 'fixture-app-3',
      opportunityId: 'fixture-opp-3',
      opportunityTitle: 'Biotechnology Research Assistant',
      organizationName: 'Verdant BioLabs Ltd',
      submittedAt: '2026-12-02T09:00:00.000Z',
      status: 'accepted',
    },
  ];
}

function fixtureProfileCompletion(): ProfileCompletionData {
  return {
    percentage: 100,
    completedSections: 6,
    totalSections: 6,
    requiredComplete: true,
    message:
      'No missing required information. SIWES placement details become required after assignment.',
  };
}

function fixtureRecommendedOrganizations(): OrganizationRecord[] {
  return [
    {
      id: 'fixture-org-1',
      name: 'Kestrel Systems Hub',
      logoUrl: null,
      industry: 'Technology',
      location: 'Benin City',
    },
    {
      id: 'fixture-org-2',
      name: 'Apex Grid Engineering',
      logoUrl: null,
      industry: 'Engineering',
      location: 'Warri',
    },
    {
      id: 'fixture-org-3',
      name: 'Verdant BioLabs Ltd',
      logoUrl: null,
      industry: 'Biotechnology',
      location: 'Benin City',
    },
  ];
}

function fixtureNotifications(): NotificationRecord[] {
  const now = Date.now();
  const hoursAgo = (hours: number) => new Date(now - hours * 60 * 60 * 1000).toISOString();
  return [
    {
      id: 'fixture-notif-1',
      type: 'application_update',
      title: 'Application shortlisted',
      description: 'Kestrel Systems Hub shortlisted your application.',
      createdAt: hoursAgo(2),
      read: false,
    },
    {
      id: 'fixture-notif-2',
      type: 'message',
      title: 'New message',
      description: 'Apex Grid Engineering sent you a message.',
      createdAt: hoursAgo(5),
      read: false,
    },
    {
      id: 'fixture-notif-3',
      type: 'opportunity',
      title: 'New opportunity',
      description: 'Research Assistant role at Verdant BioLabs.',
      createdAt: hoursAgo(24),
      read: true,
    },
  ];
}

function fixtureNewOpportunities(): OpportunityRecord[] {
  return [
    {
      id: 'fixture-opp-4',
      title: 'Software Development Student',
      organizationName: 'Kestrel Systems Hub',
      location: 'Benin City',
      deadline: '2026-12-20T09:00:00.000Z',
    },
    {
      id: 'fixture-opp-5',
      title: 'Research Assistant — Biotechnology',
      organizationName: 'Verdant BioLabs Ltd',
      location: 'Benin City',
      deadline: '2026-12-22T09:00:00.000Z',
    },
    {
      id: 'fixture-opp-6',
      title: 'Grid Engineering Intern',
      organizationName: 'Apex Grid Engineering',
      location: 'Warri',
      deadline: '2026-12-24T09:00:00.000Z',
    },
  ];
}

/* -------------------------------------------------------------------------- */
/* Public boundary                                                            */
/* -------------------------------------------------------------------------- */

export async function fetchStudentOverview(
  input: StoredStudentProfileInput,
): Promise<StudentOverviewData> {
  await wait(FIXTURE_DELAY_MS);

  // TODO(backend integration): replace fixture fields with a real API response.
  return {
    profile: buildProfile(input),
    applicationSummary: fixtureApplicationSummary(),
    profileCompletion: fixtureProfileCompletion(),
    recentApplications: fixtureRecentApplications(),
    recommendedOrganizations: fixtureRecommendedOrganizations(),
    notifications: fixtureNotifications(),
    newOpportunities: fixtureNewOpportunities(),
  };
}
