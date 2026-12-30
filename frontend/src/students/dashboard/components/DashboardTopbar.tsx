import { Bell, ChevronRight, Menu } from 'lucide-react';
import { Avatar } from './Avatar';

type DashboardTopbarProps = {
  sectionLabel: string;
  studentName: string;
  studentLevel: string;
  avatarUrl: string | null;
  onToggleSidebar: () => void;
  onOpenNotifications: () => void;
};

export function DashboardTopbar({
  sectionLabel,
  studentName,
  studentLevel,
  avatarUrl,
  onToggleSidebar,
  onOpenNotifications,
}: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy"
        >
          <Menu aria-hidden="true" size={17} strokeWidth={1.75} />
        </button>
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-[13px]">
          <span className="shrink-0 text-slate-500">Student Dashboard</span>
          <ChevronRight aria-hidden="true" size={14} className="shrink-0 text-slate-300" />
          <span className="truncate font-semibold text-navy">{sectionLabel}</span>
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Open notifications"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy"
        >
          <Bell aria-hidden="true" size={18} strokeWidth={1.75} />
        </button>
        <span aria-hidden="true" className="hidden h-8 w-px bg-slate-200 sm:block" />
        <div className="flex items-center gap-2.5">
          <Avatar
            name={studentName}
            src={avatarUrl}
            className="h-9 w-9"
            textClassName="text-[12px]"
          />
          <div className="hidden leading-tight sm:block">
            <p className="text-[13px] font-semibold text-navy">{studentName}</p>
            <p className="text-[11px] text-slate-500">{studentLevel}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
