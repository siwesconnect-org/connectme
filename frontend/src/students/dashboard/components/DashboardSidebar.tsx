import { useEffect, useRef, useState } from 'react';
import { EllipsisVertical, HelpCircle, Link2, LogOut, X } from 'lucide-react';
import { SUPPORT_EMAIL } from '../../../services/authApi';
import { Avatar } from './Avatar';
import { DASHBOARD_TABS, type DashboardTabId } from './dashboardTabs';

type DashboardSidebarProps = {
  activeTab: DashboardTabId;
  onSelectTab: (tab: DashboardTabId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  studentName: string;
  studentLevel: string;
  avatarUrl: string | null;
  onSignOut: () => void;
  signingOut: boolean;
};

export function DashboardSidebar({
  activeTab,
  onSelectTab,
  mobileOpen,
  onCloseMobile,
  studentName,
  studentLevel,
  avatarUrl,
  onSignOut,
  signingOut,
}: DashboardSidebarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [menuOpen]);

  const handleSelect = (tab: DashboardTabId) => {
    onSelectTab(tab);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-navy-900/50 lg:hidden"
        />
      )}
      <aside
        aria-label="Student dashboard navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] shrink-0 flex-col bg-navy text-white transition-transform duration-200 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 pb-5 pt-5">
          <a href="/" className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-emerald text-white"
            >
              <Link2 size={18} strokeWidth={2.25} />
            </span>
            <span className="leading-tight">
              <span className="block text-[16px] font-bold tracking-[-0.01em] text-white">
                SIWES Connect
              </span>
              <span className="block text-[9.5px] font-medium tracking-[0.01em] text-slate-400">
                Connect • Apply • Get Placed
              </span>
            </span>
          </a>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          <p className="px-2 pb-2 pt-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Menu
          </p>
          <ul className="space-y-0.5">
            {DASHBOARD_TABS.map(({ id, label, icon: Icon }) => {
              const active = id === activeTab;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(id)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13.5px] transition-colors ${
                      active
                        ? 'bg-white/10 font-semibold text-white'
                        : 'font-medium text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon
                      aria-hidden="true"
                      size={17}
                      strokeWidth={1.75}
                      className={active ? 'text-emerald' : 'text-slate-400'}
                    />
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="px-3 pb-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <HelpCircle aria-hidden="true" size={17} strokeWidth={1.75} className="text-emerald" />
            <p className="mt-2 text-[13px] font-semibold text-white">Need help?</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-slate-400">
              Read the student guide or contact support.
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=SIWES%20Connect%20Help`}
              className="mt-2 inline-block text-[12px] font-semibold text-emerald hover:text-emerald/80"
            >
              Open help centre
            </a>
          </div>
        </div>

        <div className="relative border-t border-white/10 px-4 py-3" ref={menuRef}>
          <div className="flex items-center gap-2.5">
            <Avatar
              name={studentName}
              src={avatarUrl}
              className="h-9 w-9"
              textClassName="text-[12px]"
            />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[12.5px] font-semibold text-white">{studentName}</p>
              <p className="truncate text-[11px] text-slate-400">{studentLevel}</p>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Account options"
              aria-expanded={menuOpen}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <EllipsisVertical size={16} />
            </button>
          </div>
          {menuOpen && (
            <div className="absolute bottom-full left-3 right-3 mb-1 rounded-lg border border-white/10 bg-navy-800 p-1 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSignOut();
                }}
                disabled={signingOut}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-[12.5px] font-medium text-slate-200 hover:bg-white/10 disabled:opacity-60"
              >
                <LogOut aria-hidden="true" size={15} strokeWidth={1.75} />
                {signingOut ? 'Signing out...' : 'Sign out'}
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
