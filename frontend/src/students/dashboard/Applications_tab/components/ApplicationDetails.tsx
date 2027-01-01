import { FileText, MessageSquare } from 'lucide-react';
import { formatFullDate } from '../format';
import type { StudentApplication } from '../types';
import { StatusBadge } from './StatusBadge';

type ApplicationDetailsProps = {
  application: StudentApplication | null;
  onMessageOrganization: () => void;
  onViewFullDetails: () => void;
};

export function ApplicationDetails({
  application,
  onMessageOrganization,
  onViewFullDetails,
}: ApplicationDetailsProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <header className="flex min-h-[56px] items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
        <h2 className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-navy">
          <FileText aria-hidden="true" size={17} strokeWidth={1.75} className="shrink-0 text-emerald-deep" />
          Application details
        </h2>
        {application && <StatusBadge status={application.status} />}
      </header>

      {!application ? (
        <div className="px-5 py-10 text-center">
          <p className="text-[13px] font-semibold text-navy">Select an application</p>
          <p className="mx-auto mt-1 max-w-xs text-[12px] leading-relaxed text-slate-500">
            Choose an application from the list to see its details and organization response.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-4 px-5 py-4">
            <div>
              <h3 className="text-[15px] font-bold leading-snug text-navy">
                {application.opportunityTitle}
              </h3>
              <p className="mt-1 text-[11.5px] text-slate-500">
                {application.organizationName} · Applied {formatFullDate(application.submittedAt)}
              </p>
            </div>

            <dl className="space-y-3">
              <div>
                <dt className="text-[11px] text-slate-400">Opportunity</dt>
                <dd className="mt-0.5 text-[13.5px] font-medium text-navy">
                  {application.opportunityField || 'Not specified'}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-slate-400">Location</dt>
                <dd className="mt-0.5 text-[13.5px] font-medium text-navy">
                  {application.location || 'Not specified'}
                </dd>
              </div>
            </dl>

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5">
              <p className="text-[12px] font-bold text-navy">Organization response</p>
              {application.organizationResponse ? (
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600">
                  {application.organizationResponse}
                </p>
              ) : (
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">
                  No response from the organization yet. You will see their message here when they respond.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-4 sm:flex-row">
            <button
              type="button"
              onClick={onMessageOrganization}
              className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-navy px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
            >
              <MessageSquare aria-hidden="true" size={15} strokeWidth={1.75} />
              Message organization
            </button>
            <button
              type="button"
              onClick={onViewFullDetails}
              className="inline-flex h-10 flex-1 items-center justify-center rounded-lg border border-navy/80 bg-white px-4 text-[12.5px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
            >
              View full details
            </button>
          </div>
        </>
      )}
    </section>
  );
}
