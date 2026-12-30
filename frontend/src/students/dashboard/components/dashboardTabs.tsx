import {
  Bell,
  BookOpen,
  Building2,
  FileText,
  LayoutGrid,
  MessageSquare,
  Settings,
  Star,
  UserRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type DashboardTabId =
  | 'overview'
  | 'profile-completion'
  | 'applications'
  | 'organizations'
  | 'messages'
  | 'notifications'
  | 'activity-logbook'
  | 'reviews'
  | 'settings';

export type DashboardTabDefinition = {
  id: DashboardTabId;
  label: string;
  icon: LucideIcon;
};

export const DASHBOARD_TABS: DashboardTabDefinition[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'profile-completion', label: 'Profile Completion', icon: UserRound },
  { id: 'applications', label: 'Applications', icon: FileText },
  { id: 'organizations', label: 'Organizations', icon: Building2 },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'activity-logbook', label: 'Activity Logbook', icon: BookOpen },
  { id: 'reviews', label: 'Reviews & Feedback', icon: Star },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function getTabLabel(tab: DashboardTabId): string {
  return DASHBOARD_TABS.find((item) => item.id === tab)?.label ?? 'Overview';
}

export function isDashboardTab(value: string | null): value is DashboardTabId {
  return DASHBOARD_TABS.some((item) => item.id === value);
}

/** Reads the active tab from the URL query (`?tab=...`). Defaults to Overview. */
export function readTabFromUrl(): DashboardTabId {
  try {
    const value = new URLSearchParams(window.location.search).get('tab');
    return isDashboardTab(value) ? value : 'overview';
  } catch {
    return 'overview';
  }
}
