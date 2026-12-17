import { Building2 } from 'lucide-react';

type OrganizationPortalBadgeProps = {
  className?: string;
};

export function OrganizationPortalBadge({ className = '' }: OrganizationPortalBadgeProps) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-[13px] font-semibold text-oxford ${className}`}
    >
      <Building2 aria-hidden="true" size={15} strokeWidth={1.5} />
      Organization Portal
    </span>
  );
}
