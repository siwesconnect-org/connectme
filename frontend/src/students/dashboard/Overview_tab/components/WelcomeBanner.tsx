import { Check, Search } from 'lucide-react';
import { Avatar } from '../../components/Avatar';
import type { ProfileCompletionData, StudentOverviewProfile } from '../types';

type WelcomeBannerProps = {
  profile: StudentOverviewProfile;
  profileCompletion: ProfileCompletionData;
  onFindPlacement: () => void;
};

export function WelcomeBanner({ profile, profileCompletion, onFindPlacement }: WelcomeBannerProps) {
  const firstName = profile.fullName.trim().split(/\s+/)[0] || 'Student';

  return (
    <section className="relative overflow-hidden rounded-2xl bg-navy px-5 py-6 text-white sm:px-7 sm:py-7">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-emerald/25 blur-2xl sm:-right-10 sm:-top-24 sm:h-64 sm:w-64"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-24 h-56 w-56 rounded-full border border-white/[0.06]"
      />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Avatar
            name={profile.fullName}
            src={profile.avatarUrl}
            className="h-20 w-20 ring-4 ring-white/10 sm:h-[88px] sm:w-[88px]"
            textClassName="text-[24px]"
          />
          <div className="min-w-0">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-emerald">
              Welcome back
            </p>
            <h2 className="mt-1 text-[22px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[26px]">
              Welcome back, {firstName}
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">
              {profile.course} · {profile.academicLevel} · {profile.institution}
            </p>
            <span
              className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold ${
                profileCompletion.requiredComplete
                  ? 'bg-emerald/15 text-emerald'
                  : 'bg-amber-400/15 text-amber-300'
              }`}
            >
              <Check aria-hidden="true" size={13} strokeWidth={2.25} />
              {profileCompletion.requiredComplete
                ? 'Required details complete'
                : `Profile ${profileCompletion.percentage}% complete`}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onFindPlacement}
          className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 text-[13px] font-semibold text-navy transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:w-auto"
        >
          <Search aria-hidden="true" size={16} strokeWidth={2} />
          Find a Placement
        </button>
      </div>
    </section>
  );
}
