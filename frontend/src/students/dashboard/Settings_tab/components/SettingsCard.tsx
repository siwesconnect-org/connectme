import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

type SettingsCardProps = {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
};

export function SettingsCard({ icon: Icon, title, children }: SettingsCardProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <header className="flex min-h-[56px] items-center gap-2.5 border-b border-slate-100 px-5 py-3">
        <Icon aria-hidden="true" size={17} strokeWidth={1.75} className="shrink-0 text-emerald" />
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-navy">{title}</h2>
      </header>
      {children}
    </section>
  );
}
