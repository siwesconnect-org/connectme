import { useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { AlertCircle, Check, CheckCircle2, Loader2, PenLine, X } from 'lucide-react';
import { createLogbookEntry } from '../../../../services/activityLogbookApi';
import { todayIso } from '../format';
import type { ActivityLogbookEntry, LogbookEntryType } from '../types';

type NewEntryFormProps = {
  studentId: string;
  onCreated: (entry: ActivityLogbookEntry) => void;
};

type FormErrors = {
  activityDate?: string;
  tasksPerformed?: string;
  skillsAcquired?: string;
};

const MAX_SKILL_LENGTH = 32;
const MAX_SKILLS = 12;

function normalizeSkill(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

function addSkills(existing: string[], draft: string): string[] {
  const next = [...existing];
  for (const raw of draft.split(',')) {
    const skill = normalizeSkill(raw);
    if (!skill) continue;
    const cut = skill.length > MAX_SKILL_LENGTH ? skill.slice(0, MAX_SKILL_LENGTH).trim() : skill;
    const duplicate = next.some((item) => item.toLowerCase() === cut.toLowerCase());
    if (!duplicate && next.length < MAX_SKILLS) next.push(cut);
  }
  return next;
}

const fieldClass =
  'h-11 w-full rounded-lg border bg-white px-3.5 text-[13.5px] text-navy transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2';
const normalFieldClass = `${fieldClass} border-slate-300 focus:border-emerald-deep focus:ring-emerald/20`;
const errorFieldClass = `${fieldClass} border-red-400 focus:border-red-500 focus:ring-red-500/15`;

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-600">
      <AlertCircle aria-hidden="true" size={13} strokeWidth={2} className="shrink-0" />
      {message}
    </p>
  );
}

export function NewEntryForm({ studentId, onCreated }: NewEntryFormProps) {
  const [activityDate, setActivityDate] = useState<string>(() => todayIso());
  const [entryType, setEntryType] = useState<LogbookEntryType>('daily');
  const [tasksPerformed, setTasksPerformed] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [skillDraft, setSkillDraft] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const savingRef = useRef(false);

  const maxDate = todayIso();

  const commitDraft = (): string[] => {
    const merged = addSkills(skills, skillDraft);
    setSkills(merged);
    setSkillDraft('');
    return merged;
  };

  const validate = (skillsForSubmit: string[]): FormErrors => {
    const next: FormErrors = {};
    if (!activityDate) {
      next.activityDate = 'Select the date of the activity.';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(activityDate)) {
      next.activityDate = 'Enter a valid date.';
    } else if (activityDate > maxDate) {
      next.activityDate = 'The activity date cannot be in the future.';
    }
    if (!tasksPerformed.trim()) {
      next.tasksPerformed = 'Describe the tasks you performed.';
    } else if (tasksPerformed.trim().length < 10) {
      next.tasksPerformed = 'Add a little more detail about the tasks you performed.';
    }
    if (skillsForSubmit.length === 0) {
      next.skillsAcquired = 'Add at least one skill acquired.';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (savingRef.current) return;

    setSuccessMessage(null);
    setSubmitError(null);

    const skillsForSubmit = addSkills(skills, skillDraft);
    setSkills(skillsForSubmit);
    setSkillDraft('');

    const nextErrors = validate(skillsForSubmit);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    savingRef.current = true;
    setSaving(true);
    try {
      const created = await createLogbookEntry(
        { id: studentId },
        {
          activityDate,
          entryType,
          tasksPerformed,
          skillsAcquired: skillsForSubmit,
        },
      );
      onCreated(created);
      setTasksPerformed('');
      setSkills([]);
      setSkillDraft('');
      setErrors({});
      setSuccessMessage(
        'Entry added for this session. It is not saved to the server yet, so it will clear when you reload the page.',
      );
    } catch (error: unknown) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : 'Your entry could not be added. Check your connection and try again.',
      );
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  const handleSkillKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      commitDraft();
      setErrors((previous) => ({ ...previous, skillsAcquired: undefined }));
    } else if (event.key === 'Backspace' && skillDraft === '' && skills.length > 0) {
      setSkills((previous) => previous.slice(0, -1));
    }
  };

  const removeSkill = (skill: string) => {
    setSkills((previous) => previous.filter((item) => item !== skill));
  };

  return (
    <section
      id="logbook-entry-form"
      aria-labelledby="new-logbook-entry-heading"
      className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <header className="flex min-h-[56px] items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
        <h2
          id="new-logbook-entry-heading"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-navy"
        >
          <PenLine aria-hidden="true" size={17} strokeWidth={1.75} className="shrink-0 text-emerald" />
          New logbook entry
        </h2>
        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
          Daily / Weekly
        </span>
      </header>

      <form onSubmit={handleSubmit} noValidate className="space-y-4 px-5 py-5">
        <div>
          <label htmlFor="logbook-date" className="mb-1.5 block text-[12px] font-semibold text-navy">
            Date
          </label>
          <input
            id="logbook-date"
            type="date"
            value={activityDate}
            max={maxDate}
            onChange={(event) => {
              setActivityDate(event.target.value);
              setErrors((previous) => ({ ...previous, activityDate: undefined }));
            }}
            aria-invalid={errors.activityDate ? true : undefined}
            aria-describedby={errors.activityDate ? 'logbook-date-error' : undefined}
            className={errors.activityDate ? errorFieldClass : normalFieldClass}
          />
          {errors.activityDate && <FieldError id="logbook-date-error" message={errors.activityDate} />}
        </div>

        <div>
          <label htmlFor="logbook-entry-type" className="mb-1.5 block text-[12px] font-semibold text-navy">
            Entry type
          </label>
          <select
            id="logbook-entry-type"
            value={entryType}
            onChange={(event) => setEntryType(event.target.value === 'weekly' ? 'weekly' : 'daily')}
            className={`${normalFieldClass} cursor-pointer`}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>
        </div>

        <div>
          <label htmlFor="logbook-tasks" className="mb-1.5 block text-[12px] font-semibold text-navy">
            Tasks performed
          </label>
          <textarea
            id="logbook-tasks"
            rows={4}
            value={tasksPerformed}
            onChange={(event) => {
              setTasksPerformed(event.target.value);
              setErrors((previous) => ({ ...previous, tasksPerformed: undefined }));
            }}
            placeholder="Describe the tasks you performed"
            aria-invalid={errors.tasksPerformed ? true : undefined}
            aria-describedby={errors.tasksPerformed ? 'logbook-tasks-error' : undefined}
            className={`${
              errors.tasksPerformed ? errorFieldClass : normalFieldClass
            } h-auto min-h-[112px] resize-y py-3 leading-relaxed`}
          />
          {errors.tasksPerformed && (
            <FieldError id="logbook-tasks-error" message={errors.tasksPerformed} />
          )}
        </div>

        <div>
          <label htmlFor="logbook-skills" className="mb-1.5 block text-[12px] font-semibold text-navy">
            Skills acquired
          </label>
          <input
            id="logbook-skills"
            type="text"
            value={skillDraft}
            onChange={(event) => {
              setSkillDraft(event.target.value);
              setErrors((previous) => ({ ...previous, skillsAcquired: undefined }));
            }}
            onKeyDown={handleSkillKeyDown}
            onBlur={() => {
              if (skillDraft.trim()) commitDraft();
            }}
            placeholder="e.g. Python, data analysis, teamwork"
            autoComplete="off"
            aria-invalid={errors.skillsAcquired ? true : undefined}
            aria-describedby={errors.skillsAcquired ? 'logbook-skills-error' : 'logbook-skills-hint'}
            className={errors.skillsAcquired ? errorFieldClass : normalFieldClass}
          />
          <p id="logbook-skills-hint" className="mt-1.5 text-[11.5px] text-slate-500">
            Press Enter or a comma to add each skill.
          </p>
          {skills.length > 0 && (
            <ul aria-label="Skills added" className="mt-2 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-md bg-slate-100 py-1 pl-2 pr-1 text-[11.5px] font-medium text-navy"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    aria-label={`Remove ${skill}`}
                    className="flex h-4 w-4 items-center justify-center rounded text-slate-400 transition-colors hover:bg-slate-200 hover:text-navy"
                  >
                    <X aria-hidden="true" size={11} strokeWidth={2} />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {errors.skillsAcquired && (
            <FieldError id="logbook-skills-error" message={errors.skillsAcquired} />
          )}
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-red-700"
          >
            <AlertCircle aria-hidden="true" size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-lg border border-emerald/20 bg-emerald/10 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-emerald-deep"
          >
            <CheckCircle2 aria-hidden="true" size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          aria-busy={saving}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {saving ? (
            <>
              <Loader2 aria-hidden="true" size={15} strokeWidth={2} className="animate-spin" />
              Saving entry...
            </>
          ) : (
            <>
              <Check aria-hidden="true" size={16} strokeWidth={2} />
              Save entry
            </>
          )}
        </button>
      </form>
    </section>
  );
}
