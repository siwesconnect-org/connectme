import { APPLICATION_STATUS_META } from '../status';
import type { ApplicationStatus } from '../types';

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const meta = APPLICATION_STATUS_META[status];
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-md px-2.5 py-1 text-[10.5px] font-bold ${meta.badgeClassName}`}
    >
      {meta.label}
    </span>
  );
}
