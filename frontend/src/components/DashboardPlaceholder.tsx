import { LogOut } from 'lucide-react';

export function DashboardPlaceholder({
  portalLabel,
  email,
  onSignOut,
  signingOut = false,
}: {
  portalLabel: string;
  email: string;
  onSignOut: () => void;
  signingOut?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-page font-auth text-ink">
      <header className="border-b border-divider bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-oxford text-[13px] font-bold tracking-tight text-white"
            >
              SC
            </span>
            <div className="leading-tight">
              <p className="text-[17px] font-semibold tracking-[-0.01em] text-oxford">SIWES Connect</p>
              <p className="text-xs text-ink-secondary">{portalLabel}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            disabled={signingOut}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-oxford bg-white px-4 text-[14px] font-semibold text-oxford transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut aria-hidden="true" size={16} strokeWidth={1.75} />
            {signingOut ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <section className="w-full max-w-xl rounded-2xl border border-divider bg-white px-6 py-12 text-center shadow-sm sm:px-10">
          <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3.5 py-1.5 text-[13px] font-semibold text-oxford">
            {portalLabel}
          </span>
          <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[34px]">
            Welcome to SIWES Connect
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
            You are signed in as <span className="font-semibold text-oxford">{email}</span>.
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
            Your dashboard is coming soon. Check back after the next update.
          </p>
        </section>
      </main>
    </div>
  );
}
