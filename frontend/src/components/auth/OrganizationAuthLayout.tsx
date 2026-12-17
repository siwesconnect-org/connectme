import type { ReactNode } from 'react';
import { BrandLogo } from './BrandLogo';
import { BrandPanel } from './BrandPanel';
import type { BrandFeature } from './BrandPanel';
import { BackNavigation } from './BackNavigation';

type OrganizationAuthLayoutProps = {
  headline: string;
  description: string;
  features: BrandFeature[];
  backTo: string;
  backLabel: string;
  children: ReactNode;
};

/**
 * Shared Organization Portal authentication layout:
 * 45/55 split-screen on desktop, compact brand header + content on mobile.
 */
export function OrganizationAuthLayout({
  headline,
  description,
  features,
  backTo,
  backLabel,
  children,
}: OrganizationAuthLayoutProps) {
  return (
    <div className="min-h-screen w-full bg-white font-auth text-ink lg:grid lg:min-h-screen lg:grid-cols-[45%_55%]">
      <BrandPanel headline={headline} description={description} features={features} />

      {/* Compact mobile/tablet branding header */}
      <header className="relative overflow-hidden bg-oxford px-5 pb-5 pt-5 lg:hidden">
        <div aria-hidden="true" className="brand-circle -right-16 -top-20 h-56 w-56" />
        <div aria-hidden="true" className="brand-circle -bottom-28 right-16 h-48 w-48" />
        <div className="relative z-10 flex items-center justify-between gap-3">
          <BrandLogo size="sm" />
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200">
            Organization Portal
          </span>
        </div>
        <p className="relative z-10 mt-2.5 text-xs font-medium text-slate-300/80">
          Connect • Apply • Get Placed
        </p>
      </header>

      <main className="flex min-h-0 w-full flex-col bg-white lg:min-h-screen">
        <div className="px-5 pt-6 sm:px-8 lg:px-10 lg:pt-9">
          <BackNavigation to={backTo} label={backLabel} />
        </div>

        <div className="flex flex-1 items-center">
          <div className="mx-auto w-full max-w-[512px] px-5 py-8 sm:px-8 sm:py-10 lg:px-6 lg:py-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
