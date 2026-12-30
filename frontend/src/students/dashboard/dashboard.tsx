import { useCallback, useEffect, useMemo, useState } from 'react';
import { navigate } from '../../router';
import { getStoredAuth } from '../../services/api';
import { signOutStudent } from '../../services/authApi';
import { DashboardSidebar } from './components/DashboardSidebar';
import { DashboardTopbar } from './components/DashboardTopbar';
import { TabPlaceholder } from './components/TabPlaceholder';
import {
  getTabLabel,
  readTabFromUrl,
  type DashboardTabId,
} from './components/dashboardTabs';
import { Overview } from './Overview_tab/Overview';

function profileString(profile: Record<string, unknown> | null, key: string): string {
  const value = profile?.[key];
  return typeof value === 'string' ? value.trim() : '';
}

export function StudentDashboard() {
  const path = useRoute();
  const [stored] = useState(() => getStoredAuth());
  const [profile, setProfile] = useState<Record<string, unknown>>(() => stored?.profile ?? {});
  const [signingOut, setSigningOut] = useState(false);
  const [activeTab, setActiveTab] = useState<DashboardTabId>(() => readTabFromUrl());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!stored || stored.user.role !== 'STUDENT') {
      navigate('/student/login');
      return;
    }
    if (!stored.profileCompleted) {
      navigate('/student/complete-profile');
    }
  }, [stored]);

  useEffect(() => {
    const onPop = () => setActiveTab(readTabFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const handleSelectTab = useCallback((tab: DashboardTabId) => {
    setActiveTab(tab);
    setSidebarOpen(false);
    try {
      const url = new URL(window.location.href);
      if (tab === 'overview') url.searchParams.delete('tab');
      else url.searchParams.set('tab', tab);
      window.history.pushState({}, '', `${url.pathname}${url.search}`);
    } catch {
      // Ignore history errors; the active tab still updates in state.
    }
  }, []);

  const profileInput = useMemo(() => {
    if (!stored) return null;
    return {
      id: stored.user.id,
      email: stored.user.email,
      profile: stored.profile,
    };
  }, [stored]);

  const studentName = useMemo(() => {
    const name = profileString(stored?.profile ?? null, 'full_name');
    return name || 'Student';
  }, [stored]);

  const studentLevel = useMemo(() => {
    const level = profileString(stored?.profile ?? null, 'academic_level');
    return level ? `${level} Student` : 'Student';
  }, [stored]);

  const avatarUrl = useMemo(() => {
    const profile = stored?.profile ?? null;
    return (
      profileString(profile, 'avatar_url') || profileString(profile, 'profile_photo_url') || null
    );
  }, [stored]);

  if (!stored || stored.user.role !== 'STUDENT' || !stored.profileCompleted || !profileInput) {
    return null;
  }

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    await signOutStudent();
    navigate('/student/login');
  };

  const activeTab = resolveDashboardTab(path);
  const studentName = readText(profile.full_name) || stored.user.email;
  const rawAcademicLevel = readText(profile.academic_level);
  const academicLevel = rawAcademicLevel
    ? rawAcademicLevel.toLowerCase().includes('student')
      ? rawAcademicLevel
      : `${rawAcademicLevel} Student`
    : 'Student';
  const avatarUrl = readText(profile.avatar_url) || null;

  return (
    <div className="flex min-h-screen bg-surface font-sans text-ink">
      <DashboardSidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
        studentName={studentName}
        studentLevel={studentLevel}
        avatarUrl={avatarUrl}
        onSignOut={handleSignOut}
        signingOut={signingOut}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar
          sectionLabel={getTabLabel(activeTab)}
          studentName={studentName}
          studentLevel={studentLevel}
          avatarUrl={avatarUrl}
          onToggleSidebar={() => setSidebarOpen((open) => !open)}
          onOpenNotifications={() => handleSelectTab('notifications')}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1180px]">
            {activeTab === 'overview' ? (
              <Overview profileInput={profileInput} onNavigateTab={handleSelectTab} />
            ) : (
              <TabPlaceholder
                label={getTabLabel(activeTab)}
                onBackToOverview={() => handleSelectTab('overview')}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
