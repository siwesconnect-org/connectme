import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export function SettingsErrorAlert({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-red-700"
    >
      <AlertCircle aria-hidden="true" size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function SettingsSuccessAlert({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="flex items-start gap-2 rounded-lg border border-emerald/20 bg-emerald/10 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-emerald-deep"
    >
      <CheckCircle2 aria-hidden="true" size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function SettingsInfoNote({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[12px] leading-relaxed text-slate-600">
      <Info aria-hidden="true" size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
