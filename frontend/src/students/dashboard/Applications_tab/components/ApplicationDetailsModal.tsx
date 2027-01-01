import { useEffect } from 'react';
import { FileText, X } from 'lucide-react';
import { formatFullDate } from '../format';
import type { StudentApplication } from '../types';
import { StatusBadge } from './StatusBadge';

type ApplicationDetailsModalProps = {
  application: StudentApplication;
  onClose: () => void;
};

export function ApplicationDetailsModal({ application, onClose }: ApplicationDetailsModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy-900/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-details-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white shadow-xl sm:rounded-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="sticky top-0 flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-5 py-3.5">
          <h2
            id="application-details-title"
            className="flex items-center gap-2.5 text-[15px] font-semibold text-navy"
          >
            <FileText aria-hidden="true" size={17} strokeWidth={1.75} className="text-emerald-deep" />
            Application details
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close full details"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30"
          >
            <X aria-hidden="true" size={17} />
          </button>
        </header>

        <div className="space-y-4 px-5 py-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[15px] font-bold leading-snug text-navy">
                {application.opportunityTitle}
              </h3>
              <p className="mt-1 text-[11.5px] text-slate-500">{application.organizationName}</p>
            </div>
            <StatusBadge status={application.status} />
          </div>

          <dl className="grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] text-slate-400">Organization</dt>
              <dd className="mt-0.5 text-[13px] font-medium text-navy">
                {application.organizationName}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-400">Application date</dt>
              <dd className="mt-0.5 text-[13px] font-medium text-navy">
                {formatFullDate(application.submittedAt) || 'Not available'}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-400">Opportunity</dt>
              <dd className="mt-0.5 text-[13px] font-medium text-navy">
                {application.opportunityField || 'Not specified'}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-400">Location</dt>
              <dd className="mt-0.5 text-[13px] font-medium text-navy">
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
                No response from the organization yet.
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-slate-100 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-navy/80 bg-white px-4 text-[12.5px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
