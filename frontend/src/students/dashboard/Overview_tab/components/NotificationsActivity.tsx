import { Bell, Check, MessageSquare, Megaphone, UserRound } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { OutlineButton, SectionCard } from './SectionCard';
import { formatRelativeTime } from '../format';
import type { NotificationRecord, NotificationType } from '../types';

type NotificationsActivityProps = {
  notifications: NotificationRecord[];
  onViewAll: () => void;
};

const TYPE_ICON: Record<NotificationType, LucideIcon> = {
  application_update: Check,
  message: MessageSquare,
  opportunity: Megaphone,
  account: UserRound,
};

const TYPE_STYLE: Record<NotificationType, string> = {
  application_update: 'bg-emerald/10 text-emerald-deep',
  message: 'bg-slate-100 text-slate-500',
  opportunity: 'bg-emerald/10 text-emerald-deep',
  account: 'bg-slate-100 text-slate-500',
};

export function NotificationsActivity({ notifications, onViewAll }: NotificationsActivityProps) {
  const items = [...notifications]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <SectionCard
      icon={Bell}
      title="Notifications & activity"
      action={<OutlineButton onClick={onViewAll}>View all</OutlineButton>}
    >
      {items.length === 0 ? (
        <p className="px-5 py-8 text-center text-[12.5px] text-slate-500">
          You have no notifications or recent activity.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {items.map((notification) => {
            const Icon = TYPE_ICON[notification.type];
            return (
              <li key={notification.id} className="flex items-start gap-3 px-5 py-3.5">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    TYPE_STYLE[notification.type]
                  }`}
                >
                  <Icon aria-hidden="true" size={16} strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-[13px] font-semibold text-navy">
                    {notification.title}
                    {!notification.read && (
                      <span
                        aria-label="Unread"
                        className="inline-block h-1.5 w-1.5 rounded-full bg-emerald"
                      />
                    )}
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-500">
                    {notification.description}
                  </p>
                </div>
                <span className="shrink-0 pt-0.5 text-[11px] text-slate-400">
                  {formatRelativeTime(notification.createdAt)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </SectionCard>
  );
}
