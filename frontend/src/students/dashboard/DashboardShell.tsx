import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  Building2,
  CircleHelp,
  Ellipsis,
  FileText,
  LayoutGrid,
  Link2,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  User,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from '../../components/Link';
import { SUPPORT_EMAIL } from '../../services/authApi';

export type StudentDashboardTab =
  | 'overview'
  | 'profile-completion'
  | 'applications'
  | 'organizations'
  | 'messages'
  | 'notifications'
  | 'activity-logbook'
  | 'reviews'
  | 'settings';

type DashboardTabConfig = {
  id: StudentDashboardTab;
  label: string;
  path: string;
  icon: LucideIcon;
};

export const DASHBOARD_BASE_PATH = '/student/dashboard';

export const STUDENT_DASHBOARD_TABS: DashboardTabConfig[] = [
  { id: 'overview', label: 'Overview', path: `${DASHBOARD_BASE_PATH}/overview`, icon: LayoutGrid },
  { id: 'profile-completion', label: 'Profile Completion', path: `${DASHBOARD_BASE_PATH}/profile-completion`, icon: User },
  { id: 'applications', label: 'Applications', path: `${DASHBOARD_BASE_PATH}/applications`, icon: FileText },
  { id: 'organizations', label: 'Organizations', path: `${DASHBOARD_BASE_PATH}/organizations`, icon: Building2 },
  { id: 'messages', label: 'Messages', path: `${DASHBOARD_BASE_PATH}/messages`, icon: MessageSquare },
  { id: 'notifications', label: 'Notifications', path: `${DASHBOARD_BASE_PATH}/notifications`, icon: Bell },
  { id: 'activity-logbook', label: 'Activity Logbook', path: `${DASHBOARD_BASE_PATH}/activity-logbook`, icon: BookOpen },
  { id: 'reviews', label: 'Reviews & Feedback', path: `${DASHBOARD_BASE_PATH}/reviews`, icon: Award },
  { id: 'settings', label: 'Settings', path: `${DASHBOARD_BASE_PATH}/settings`, icon: Settings },
];

export function resolveDashboardTab(path: string): StudentDashboardTab {
  const normalized = path.replace(/\/+$/, '') || '/';
  if (normalized === DASHBOARD_BASE_PATH) return 'overview';
  const match = STUDENT_DASHBOARD_TABS.find((tab) => tab.path === normalized);
  return match?.id ?? 'overview';
}

export function tabLabel(tab: StudentDashboardTab): string {
  return STUDENT_DASHBOARD_TABS.find((item) => item.id === tab)?.label ?? 'Overview';
}

function getInitials(name: string): string {
  const parts = name
    .split(/\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 0) return 'S';
  const first = parts[0][0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : '';
  return `${first}${last}`.toUpperCase() || 'S';
}

function StudentAvatar({
  name,
  avatarUrl,
  tone = 'light',
}: {
  name: string;
  avatarUrl: string | null;
  tone?: 'light' | 'dark';
}) {
  const base = 'flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-[12px] font-semibold';
  if (avatarUrl) {
    return <img src={avatarUrl} alt="" className={`${base} object-cover`} />;
  }
  return (
    <span
      aria-hidden="true"
      className={`${base} ${
        tone === 'dark'
          ? 'bg-white/10 text-white ring-1 ring-white/15'
          : 'bg-emerald/10 text-emerald-deep ring-1 ring-emerald/20'
      }`}
    >
      {getInitials(name)}
    </span>
  );
}

type DashboardShellProps = {
  activeTab: StudentDashboardTab;
  studentName: string;
  academicLevel: string;
  avatarUrl: string | null;
  onSignOut: () => void;
  signingOut?: boolean;
  children: ReactNode;
};

export function DashboardShell({
  activeTab,
  studentName,
  academicLevel,
  avatarUrl,
  onSignOut,
  signingOut = false,
  children,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );
  const [profileOpen, setProfileOpen] = useState(false);
  const activeLabel = tabLabel(activeTab);

  useEffect(() => {
    setProfileOpen(false);
  }, [activeTab]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProfileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-page font-auth text-ink">
      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 cursor-default bg-slate-900/50 lg:hidden"
        />
      ) : null}

      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-[256px] shrink-0 flex-col overflow-y-auto bg-oxford text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } ${sidebarOpen ? 'lg:flex' : 'lg:hidden'}`}
        >
          <div className="flex items-center justify-between px-5 pt-6">
            <Link
              to="/student/dashboard"
              aria-label="SIWES Connect — Student Dashboard"
              className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 focus-visible:ring-offset-oxford"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald text-white"
              >
                <Link2 size={20} strokeWidth={2} />
              </span>
              <span className="min-w-0">
                <span className="block text-[17px] font-bold leading-tight tracking-[-0.01em] text-white">
                  SIWES Connect
                </span>
                <span className="mt-1 block text-[10.5px] leading-none text-slate-300/75">
                  Connect • Apply • Get Placed
                </span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="rounded-md p-1.5 text-slate-300/80 hover:bg-white/10 hover:text-white lg:hidden"
            >
              <X aria-hidden="true" size={18} strokeWidth={1.75} />
            </button>
          </div>

          <p className="mt-8 px-7 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400/80">
            Menu
          </p>

          <nav aria-label="Student dashboard" className="mt-2.5 flex flex-col gap-0.5 px-3">
            {STUDENT_DASHBOARD_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = tab.id === activeTab;
              return (
                <Link
                  key={tab.id}
                  to={tab.path}
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-10 items-center gap-3 rounded-lg px-3 text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 focus-visible:ring-offset-oxford ${
                    active
                      ? 'bg-white/[0.09] text-white'
                      : 'text-slate-300/80 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <Icon
                    aria-hidden="true"
                    size={17}
                    strokeWidth={1.7}
                    className={active ? 'text-sky-200' : 'text-slate-400/80'}
                  />
                  <span className="truncate">{tab.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="min-h-6 flex-1" />

          <section className="mx-3 mb-4 rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <CircleHelp aria-hidden="true" size={18} strokeWidth={1.7} className="text-emerald" />
            <h2 className="mt-2.5 text-[13px] font-semibold text-white">Need help?</h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-slate-300/75">
              Read the student guide or contact support.
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="mt-2.5 inline-block rounded-sm text-[12px] font-semibold text-emerald underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 focus-visible:ring-offset-oxford"
            >
              Open help centre
            </a>
          </section>

          <div className="relative border-t border-white/10 px-4 py-4">
            {profileOpen ? (
              <div
                role="menu"
                className="absolute bottom-full right-3 mb-2 w-44 overflow-hidden rounded-lg border border-white/10 bg-[#062b52] p-1 shadow-lg"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={onSignOut}
                  disabled={signingOut}
                  className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[13px] font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <LogOut aria-hidden="true" size={15} strokeWidth={1.75} />
                  {signingOut ? 'Signing out...' : 'Sign out'}
                </button>
              </div>
            ) : null}

            <div className="flex items-center gap-3">
              <StudentAvatar name={studentName} avatarUrl={avatarUrl} tone="dark" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-white">{studentName}</p>
                <p className="mt-0.5 truncate text-[11px] text-slate-400">{academicLevel}</p>
              </div>
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                aria-label="Account options"
                aria-haspopup="menu"
                aria-expanded={profileOpen}
                className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
              >
                <Ellipsis aria-hidden="true" size={18} strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between gap-3 border-b border-divider bg-white px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen((open) => !open)}
                aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                aria-expanded={sidebarOpen}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-divider text-ink-secondary transition-colors hover:bg-page hover:text-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
              >
                <Menu aria-hidden="true" size={18} strokeWidth={1.75} />
              </button>
              <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-[13px]">
                <span className="hidden truncate text-ink-secondary sm:inline">Student Dashboard</span>
                <span aria-hidden="true" className="hidden text-ink-muted sm:inline">
                  &gt;
                </span>
                <span className="truncate font-semibold text-oxford">{activeLabel}</span>
              </nav>
            </div>

            <div className="flex shrink-0 items-center gap-3 sm:gap-4">
              <Link
                to={`${DASHBOARD_BASE_PATH}/notifications`}
                aria-label="Notifications"
                className="relative rounded-lg p-2 text-ink-secondary transition-colors hover:bg-page hover:text-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
              >
                <Bell aria-hidden="true" size={19} strokeWidth={1.6} />
              </Link>
              <span aria-hidden="true" className="hidden h-8 w-px bg-divider sm:block" />
              <div className="flex items-center gap-2.5">
                <StudentAvatar name={studentName} avatarUrl={avatarUrl} />
                <div className="hidden leading-tight sm:block">
                  <p className="max-w-[180px] truncate text-[13px] font-semibold text-oxford">{studentName}</p>
                  <p className="mt-0.5 max-w-[180px] truncate text-[11.5px] text-ink-secondary">{academicLevel}</p>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 sm:py-7 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
