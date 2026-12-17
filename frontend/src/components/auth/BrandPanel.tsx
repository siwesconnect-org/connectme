import type { LucideIcon } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { FeatureItem } from './FeatureItem';

export type BrandFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type BrandPanelProps = {
  headline: string;
  description: string;
  features: BrandFeature[];
};

export function BrandPanel({ headline, description, features }: BrandPanelProps) {
  return (
    <aside className="relative hidden h-full overflow-hidden bg-oxford text-white lg:flex lg:flex-col">
      {/* Soft light falloff and decorative circular outlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_100%_0%,rgba(22,163,106,0.16)_0%,transparent_55%),radial-gradient(90%_80%_at_0%_100%,rgba(8,84,92,0.42)_0%,transparent_62%)]" />
        <div className="brand-circle -left-40 -top-52 h-[520px] w-[520px]" />
        <div className="brand-circle -right-80 top-8 h-[680px] w-[680px]" />
        <div className="brand-circle -bottom-64 -left-28 h-[520px] w-[520px]" />
      </div>

      <div className="relative z-10 px-10 pt-10 xl:pt-11">
        <BrandLogo />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-center px-10 py-10">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-slate-200">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald" />
          Connect • Apply • Get Placed
        </span>

        <h1 className="mt-6 max-w-[540px] text-[36px] font-bold leading-[1.14] tracking-[-0.02em] text-white xl:text-[40px]">
          {headline}
        </h1>
        <p className="mt-4 max-w-[500px] text-[15px] leading-[1.65] text-slate-300/80">{description}</p>

        <ul className="mt-9 flex max-w-[500px] flex-col gap-6">
          {features.map((feature) => (
            <FeatureItem key={feature.title} {...feature} />
          ))}
        </ul>
      </div>

      <footer className="relative z-10 px-10 pb-8">
        <div className="flex items-center justify-between gap-4 text-xs">
          <span className="text-slate-400/90">© 2026 SIWES Connect</span>
          <span className="text-slate-300/80">Organization Portal</span>
        </div>
      </footer>
    </aside>
  );
}
