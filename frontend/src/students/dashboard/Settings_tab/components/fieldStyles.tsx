import { AlertCircle } from 'lucide-react';

export const fieldClass =
  'h-11 w-full rounded-lg border bg-white px-3.5 text-[13.5px] text-navy transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2';

export const normalFieldClass = `${fieldClass} border-slate-300 focus:border-emerald-deep focus:ring-emerald/20`;

export const errorFieldClass = `${fieldClass} border-red-400 focus:border-red-500 focus:ring-red-500/15`;

export function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-600">
      <AlertCircle aria-hidden="true" size={13} strokeWidth={2} className="shrink-0" />
      {message}
    </p>
  );
}
