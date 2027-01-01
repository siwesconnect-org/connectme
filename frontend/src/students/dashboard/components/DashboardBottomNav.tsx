import { Building2, Ellipsis, FileText, LayoutGrid, MessageSquare } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { DashboardTabId } from './dashboardTabs';

type DashboardBottomNavProps = {
  activeTab: DashboardTabId;
  onSelectTab: (tab: DashboardTabId) => void;
  onOpenMore: () => void;
};

type BottomNavItem = {
  id: DashboardTabId | 'more';
  label: string;
  icon: LucideIcon;
};

const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'applications', label: 'Applications', icon: FileText },
  { id: 'organizations', label: 'Organizations', icon: Building2 },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'more', label: 'More', icon: Ellipsis },
];

export function DashboardBottomNav({
  activeTab,
  onSelectTab,
  onOpenMore,
}: DashboardBottomNavProps) {
  return (
    <nav
      aria-label="Student dashboard quick navigation"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      {BOTTOM_NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const active = id === activeTab;
        const handleClick = () => {
          if (id === 'more') {
            onOpenMore();
          } else {
            onSelectTab(id as DashboardTabId);
          }
        };
        return (
          <button
            key={id}
            type="button"
            onClick={handleClick}
            aria-current={active ? 'page' : undefined}
            className={`flex h-[60px] flex-col items-center justify-center gap-1 text-[10px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy/30 ${
              active ? 'font-semibold text-emerald-deep' : 'font-medium text-slate-500 hover:text-navy'
            }`}
          >
            <Icon aria-hidden="true" size={19} strokeWidth={active ? 2 : 1.75} />
            {label}
          </button>
        );
      })}
    </nav>
  );
}
