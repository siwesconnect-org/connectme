import { Check, Pencil, UserRound } from 'lucide-react';
import { OutlineButton, SectionCard } from './SectionCard';
import type { ProfileCompletionData } from '../types';

type ProfileCompletionProps = {
  completion: ProfileCompletionData;
  onEdit: () => void;
};

function completionHeading(completion: ProfileCompletionData): string {
  if (completion.percentage >= 100) return 'Required details complete';
  if (completion.percentage > 0) return 'Profile partially complete';
  return 'Complete your profile';
}

export function ProfileCompletion({ completion, onEdit }: ProfileCompletionProps) {
  const percentage = Math.min(100, Math.max(0, completion.percentage));

  return (
    <SectionCard
      icon={UserRound}
      title="Profile completion"
      action={
        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit profile completion"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-page hover:text-navy"
        >
          <Pencil aria-hidden="true" size={14} strokeWidth={1.75} />
        </button>
      }
    >
      <div className="px-5 py-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-navy">
              {completionHeading(completion)}
            </p>
            <p className="mt-0.5 text-[12px] text-slate-500">
              {completion.completedSections} of {completion.totalSections} profile sections completed
            </p>
          </div>
          <p className="shrink-0 text-[20px] font-bold leading-none tracking-[-0.02em] text-emerald-deep">
            {percentage}%
          </p>
        </div>

        <div
          role="progressbar"
          aria-label="Profile completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentage}
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100"
        >
          <div
            className={`h-full rounded-full transition-[width] duration-500 ${
              percentage >= 100 ? 'bg-emerald' : 'bg-emerald'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div
          className={`mt-4 flex items-start gap-2 rounded-lg px-3.5 py-2.5 text-[12px] leading-relaxed ${
            completion.requiredComplete
              ? 'bg-emerald/[0.08] text-emerald-deep'
              : 'bg-amber-50 text-amber-800'
          }`}
        >
          <Check
            aria-hidden="true"
            size={14}
            strokeWidth={2.25}
            className="mt-0.5 shrink-0"
          />
          <span>{completion.message}</span>
        </div>

        <OutlineButton onClick={onEdit} className="mt-4">
          View profile completion
        </OutlineButton>
      </div>
    </SectionCard>
  );
}
