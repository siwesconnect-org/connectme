import { useCallback, useEffect, useMemo, useState } from 'react';
import { navigate, useRoute } from '../../router';
import { getStoredAuth } from '../../services/api';
import { signOutStudent } from '../../services/authApi';
import { DashboardShell, resolveDashboardTab } from './DashboardShell';
import { TabPlaceholder } from './components/TabPlaceholder';
import type { DashboardTabId } from './components/dashboardTabs';
import { Overview } from './Overview_tab/Overview';
import { ProfileCompletionTab } from './Profile_Completion_tab/ProfileCompletionTab';
import { ActivityLogbook } from './Activity_Logbook_tab/ActivityLogbook';
import { ReviewsFeedback } from './Reviews_and_feedback_tab/ReviewsFeedback';
import { Settings } from './Settings_tab/Settings';

function profileString(profile: Record<string, unknown> | null, key: string): string {
  const value = profile?.[key];
  return typeof value === 'string' ? value.trim() : '';
}

export function StudentDashboard() {
  const path = useRoute();
  const [stored, setStored] = useState(() => getStoredAuth());
  const [signingOut, setSigningOut] = useState(false);

  const activeTab = resolveDashboardTab(path);

  useEffect(() => {
    if (!stored || stored.user.role !== 'STUDENT') {
      navigate('/student/login');
      return;
    }

    if (!stored.profileCompleted) {
      navigate('/student/complete-profile');
    }
  }, [stored]);

  const handleProfileUpdated = useCallback(() => {
    setStored(getStoredAuth());
  }, []);

  const handleSelectTab = useCallback((tab: DashboardTabId) => {
    const destination =
      tab === 'overview' ? '/student/dashboard' : `/student/dashboard/${tab}`;

    navigate(destination);
  }, []);

  const profile = stored?.profile ?? {};

  const profileInput = useMemo(() => {
    if (!stored) return null;

    return {
      id: stored.user.id,
      email: stored.user.email,
      profile: stored.profile,
    };
  }, [stored]);

  const studentName =
    profileString(profile, 'full_name') || stored?.user.email || 'Student';

  const rawAcademicLevel = profileString(profile, 'academic_level');
  const academicLevel = rawAcademicLevel
    ? rawAcademicLevel.toLowerCase().includes('student')
      ? rawAcademicLevel
      : `${rawAcademicLevel} Student`
    : 'Student';

  const avatarUrl =
    profileString(profile, 'avatar_url') ||
    profileString(profile, 'profile_photo_url') ||
    null;

  if (!stored || stored.user.role !== 'STUDENT' || !stored.profileCompleted || !profileInput) {
    return null;
  }

  const handleSignOut = async () => {
    if (signingOut) return;

    setSigningOut(true);
    try {
      await signOutStudent();
      navigate('/student/login');
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <DashboardShell
      activeTab={activeTab}
      studentName={studentName}
      academicLevel={academicLevel}
      avatarUrl={avatarUrl}
      onSignOut={handleSignOut}
      signingOut={signingOut}
    >
      {activeTab === 'overview' ? (
        <Overview
          profileInput={profileInput}
          onNavigateTab={handleSelectTab}
        />
      ) : activeTab === 'profile-completion' ? (
        <ProfileCompletionTab
          profile={profile}
          email={stored.user.email}
          onProfileChange={handleProfileUpdated}
        />
      ) : activeTab === 'activity-logbook' ? (
        <ActivityLogbook student={{ id: profileInput.id }} />
      ) : activeTab === 'reviews' ? (
        <ReviewsFeedback student={{ id: profileInput.id }} />
      ) : activeTab === 'settings' ? (
        <Settings
          student={profileInput}
          onProfileUpdated={handleProfileUpdated}
        />
      ) : (
        <TabPlaceholder
          label={
            activeTab === 'applications'
              ? 'Applications'
              : activeTab === 'organizations'
                ? 'Organizations'
                : activeTab === 'messages'
                  ? 'Messages'
                  : 'Notifications'
          }
          onBackToOverview={() => handleSelectTab('overview')}
        />
      )}
    </DashboardShell>
  );
}
