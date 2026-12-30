import { useCallback, useEffect, useState } from 'react';
import { navigate, useRoute } from '../../router';
import { getStoredAuth } from '../../services/api';
import { signOutStudent } from '../../services/authApi';
import { DashboardShell, resolveDashboardTab, tabLabel } from './DashboardShell';
import { ProfileCompletionTab } from './Profile_Completion_tab/ProfileCompletionTab';

function readText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function StudentDashboard() {
  const path = useRoute();
  const [stored] = useState(() => getStoredAuth());
  const [profile, setProfile] = useState<Record<string, unknown>>(() => stored?.profile ?? {});
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!stored || stored.user.role !== 'STUDENT') {
      navigate('/student/login');
      return;
    }
    if (!stored.profileCompleted) {
      navigate('/student/complete-profile');
    }
  }, [stored]);

  const handleProfileChange = useCallback((next: Record<string, unknown>) => {
    setProfile(next);
  }, []);

  if (!stored || stored.user.role !== 'STUDENT' || !stored.profileCompleted) {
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
    <DashboardShell
      activeTab={activeTab}
      studentName={studentName}
      academicLevel={academicLevel}
      avatarUrl={avatarUrl}
      onSignOut={handleSignOut}
      signingOut={signingOut}
    >
      {activeTab === 'profile-completion' ? (
        <ProfileCompletionTab
          profile={profile}
          email={stored.user.email}
          onProfileChange={handleProfileChange}
        />
      ) : (
        <section className="rounded-xl border border-divider bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-deep">Student Dashboard</p>
          <h1 className="mt-1.5 text-[28px] font-bold leading-tight tracking-[-0.02em] text-oxford">
            {tabLabel(activeTab)}
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-ink-secondary">
            This section is not available yet. Check back soon.
          </p>
        </section>
      )}
    </DashboardShell>
  );
}
