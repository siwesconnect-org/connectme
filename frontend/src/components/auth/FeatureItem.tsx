import type { LucideIcon } from 'lucide-react';

type FeatureItemProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function FeatureItem({ icon: Icon, title, description }: FeatureItemProps) {
  return (
    <li className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald/25 bg-emerald/15 text-emerald"
      >
        <Icon size={16} strokeWidth={1.5} />
      </span>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold leading-snug text-white">{title}</h3>
        <p className="mt-1 text-[13px] leading-[1.55] text-slate-400">{description}</p>
      </div>
    </li>
  );
}
