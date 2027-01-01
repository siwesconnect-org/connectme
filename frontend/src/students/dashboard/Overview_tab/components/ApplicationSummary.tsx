import { ChartNoAxesColumn, FileText } from 'lucide-react';
import { OutlineButton, SectionCard } from './SectionCard';
import { APPLICATION_STATUS_META, APPLICATION_STATUS_ORDER } from '../status';
import type { ApplicationSummaryData } from '../types';

type ApplicationSummaryProps = {
  summary: ApplicationSummaryData;
  onBrowseOpportunities: () => void;
  onViewAllApplications: () => void;
};

export function ApplicationSummary({
  summary,
  onBrowseOpportunities,
  onViewAllApplications,
}: ApplicationSummaryProps) {
  const isEmpty = summary.totalSubmitted === 0;

  return (
    <SectionCard
      icon={ChartNoAxesColumn}
      title="Application summary"
      action={
        !isEmpty ? (
          <OutlineButton onClick={onViewAllApplications}>View applications</OutlineButton>
        ) : undefined
      }
    >
      {isEmpty ? (
        <div className="flex flex-col items-center px-5 py-8 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <FileText aria-hidden="true" size={20} strokeWidth={1.75} />
          </span>
          <p className="mt-3 text-[14px] font-semibold text-navy">No applications submitted yet</p>
          <p className="mt-1 max-w-sm text-[12.5px] leading-relaxed text-slate-500">
            When you apply for a placement, your submitted applications and their statuses will
            appear here.
          </p>
          <OutlineButton onClick={onBrowseOpportunities} className="mt-4">
            Browse opportunities
          </OutlineButton>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3">
          <div className="col-span-2 flex items-center justify-between rounded-xl bg-navy px-4 py-4 text-white sm:col-span-1 sm:flex-col sm:items-start sm:justify-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-300 sm:order-2 sm:mt-1">
              Total submitted
            </span>
            <span className="text-[30px] font-bold leading-none tracking-[-0.02em] text-white sm:order-1">
              {summary.totalSubmitted}
            </span>
          </div>

          {APPLICATION_STATUS_ORDER.map((status) => {
            const meta = APPLICATION_STATUS_META[status];
            const count = summary.statusCounts[status];
            return (
              <div
                key={status}
                className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-page px-4 py-3 sm:justify-between"
              >
                <span className={`text-[11.5px] font-semibold ${meta.countClassName}`}>
                  {meta.label}
                </span>
                <span className="text-[20px] font-bold leading-none tracking-[-0.02em] text-navy">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </SectionCard>
  );
}
