import type { ApplicationStatus } from './types';

type StatusMeta = {
  label: string;
  badgeClassName: string;
};

export const APPLICATION_STATUS_META: Record<ApplicationStatus, StatusMeta> = {
  pending: {
    label: 'Pending',
    badgeClassName: 'bg-slate-100 text-slate-600',
  },
  shortlisted: {
    label: 'Shortlisted',
    badgeClassName: 'bg-blue-50 text-blue-700',
  },
  accepted: {
    label: 'Accepted',
    badgeClassName: 'bg-emerald/10 text-emerald-deep',
  },
  rejected: {
    label: 'Rejected',
    badgeClassName: 'bg-red-50 text-red-600',
  },
};

export const APPLICATION_STATUS_OPTIONS: { value: ApplicationStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'shortlisted', label: 'Shortlisted' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'rejected', label: 'Rejected' },
];
