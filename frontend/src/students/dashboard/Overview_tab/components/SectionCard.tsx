import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

type SectionCardProps = {
  icon: LucideIcon;
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function SectionCard({ icon: Icon, title, action, children, className = '' }: SectionCardProps) {
  return (
    <section
      className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
    >
      <header className="flex min-h-[56px] items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
        <h2 className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-navy">
          <Icon aria-hidden="true" size={17} strokeWidth={1.75} className="shrink-0 text-emerald" />
          {title}
        </h2>
        {action}
      </header>
      {children}
    </section>
  );
}

export function OutlineButton({
  children,
  onClick,
  ariaLabel,
  className = '',
}: {
  children: ReactNode;
  onClick: () => void;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-navy/80 bg-white px-3.5 text-[12.5px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 ${className}`}
    >
      {children}
    </button>
  );
}
