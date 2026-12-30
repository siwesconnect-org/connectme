import type { ApplicationStatus } from './types';

export const APPLICATION_STATUS_ORDER: ApplicationStatus[] = [
  'pending',
  'under_review',
  'shortlisted',
  'accepted',
  'rejected',
];

type StatusMeta = {
  label: string;
  badgeClassName: string;
  countClassName: string;
};

export const APPLICATION_STATUS_META: Record<ApplicationStatus, StatusMeta> = {
  pending: {
    label: 'Pending',
    badgeClassName: 'bg-slate-100 text-slate-600',
    countClassName: 'text-slate-700',
  },
  under_review: {
    label: 'Under Review',
    badgeClassName: 'bg-blue-50 text-blue-700',
    countClassName: 'text-blue-700',
  },
  shortlisted: {
    label: 'Shortlisted',
    badgeClassName: 'bg-slate-100 text-slate-700',
    countClassName: 'text-slate-700',
  },
  accepted: {
    label: 'Accepted',
    badgeClassName: 'bg-emerald/10 text-emerald-deep',
    countClassName: 'text-emerald-deep',
  },
  rejected: {
    label: 'Rejected',
    badgeClassName: 'bg-red-50 text-red-600',
    countClassName: 'text-red-600',
  },
};
