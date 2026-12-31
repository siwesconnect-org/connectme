import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Check,
  CircleAlert,
  FileText,
  LoaderCircle,
  Mail,
  Pencil,
  RefreshCw,
  User,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { fetchStudentProfile } from '../../../services/authApi';
import { EditSectionModal } from './EditSectionModal';
import { SectionCard } from './SectionCard';
import type { SectionBadgeTone } from './SectionCard';
import type { ProfileSectionId } from './profileCompletion';
import {
  PROFILE_SECTION_LABELS,
  computeCompletion,
  displayCvFileName,
  toProfileData,
} from './profileCompletion';

type ProfileCompletionTabProps = {
  profile: Record<string, unknown>;
  email: string;
  onProfileChange: (profile: Record<string, unknown>) => void;
};

const SECTION_ICONS: Record<ProfileSectionId, LucideIcon> = {
  personal: User,
  contact: Mail,
  academic: BookOpen,
  skills: Award,
  cv: FileText,
  siwes: Briefcase,
};

export function ProfileCompletionTab({ profile, email, onProfileChange }: ProfileCompletionTabProps) {
  const [refreshing, setRefreshing] = useState(true);
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [editing, setEditing] = useState<ProfileSectionId | null>(null);

  useEffect(() => {
    let cancelled = false;
    setRefreshing(true);
    setRefreshError(null);
    fetchStudentProfile()
      .then((fresh) => {
        if (!cancelled && fresh) onProfileChange(fresh);
      })
      .catch(() => {
        if (!cancelled) {
          setRefreshError('Could not load the latest profile from the server. Showing your saved session details.');
        }
      })
      .finally(() => {
        if (!cancelled) setRefreshing(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey, onProfileChange]);

  const data = useMemo(() => toProfileData(profile, email), [profile, email]);
  const completion = useMemo(() => computeCompletion(data), [data]);

  const badgeFor = (id: ProfileSectionId): { label: string; tone: SectionBadgeTone } => {
    if (completion.complete[id]) {
      if (id === 'siwes' && !completion.siwesAssigned) {
        return { label: 'Placement pending', tone: 'pending' };
      }
      return { label: 'Complete', tone: 'complete' };
    }
    return { label: 'Incomplete', tone: 'incomplete' };
  };

  const sectionTitle = (id: ProfileSectionId) => PROFILE_SECTION_LABELS[id];

  const openSection = (id: ProfileSectionId) => setEditing(id);

  const handleEditProfile = () => {
    const firstMissing = completion.missing[0] ?? 'personal';
    const target = firstMissing === 'cv' || firstMissing === 'siwes' ? 'personal' : firstMissing;
    setEditing(target);
  };

  const handleSaved = (updated: Record<string, unknown>) => {
    onProfileChange(updated);
    setEditing(null);
  };

  const personalDescription = data.fullName
    ? 'Bio, photo, date of birth and gender added.'
    : 'Add your full name to complete this section.';

  const missingContactParts = [
    data.phone ? null : 'phone number',
    data.location ? null : 'location',
  ].filter((part): part is string => Boolean(part));
  const contactDescription =
    missingContactParts.length === 0
      ? 'Phone and location added.'
      : `Add your ${missingContactParts.join(' and ')}.`;

  const course = data.department || data.areaOfStudy;
  const academicLine = [course, data.academicLevel].filter(Boolean).join(' · ');
  const cvFileName = displayCvFileName(data);

  return (
    <div aria-busy={refreshing || undefined}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-deep">Student Dashboard</p>
          <h1 className="mt-1.5 text-[28px] font-bold leading-tight tracking-[-0.02em] text-oxford sm:text-[30px]">
            Profile Completion
          </h1>
          <p className="mt-1.5 text-[14px] leading-relaxed text-ink-secondary">
            Track your progress and manage your profile information.
          </p>
        </div>
        <button
          type="button"
          onClick={handleEditProfile}
          className="inline-flex h-10 w-fit shrink-0 items-center justify-center gap-2 rounded-lg bg-oxford px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#00295a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
        >
          <Pencil aria-hidden="true" size={15} strokeWidth={1.75} />
          Edit profile
        </button>
      </div>

      {refreshError ? (
        <div
          role="status"
          className="mt-5 flex items-start justify-between gap-3 rounded-lg border border-status-warning/25 bg-amber-50 px-4 py-3 text-[12.5px] leading-relaxed text-status-warning-dark"
        >
          <span className="flex items-start gap-2.5">
            <CircleAlert aria-hidden="true" size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
            {refreshError}
          </span>
          <button
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-[12px] font-semibold underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40"
          >
            <RefreshCw aria-hidden="true" size={13} strokeWidth={1.75} />
            Retry
          </button>
        </div>
      ) : null}

      <section
        aria-label="Profile completion progress"
        className="mt-5 rounded-xl border border-divider bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-[15px] font-semibold text-oxford">Required details complete</h2>
              {refreshing ? (
                <LoaderCircle
                  aria-label="Refreshing profile"
                  size={14}
                  strokeWidth={1.75}
                  className="animate-spin text-ink-muted"
                />
              ) : null}
            </div>
            <p className="mt-1 text-[12px] text-ink-secondary">
              {completion.completedCount} of {completion.totalCount} profile sections completed
            </p>
          </div>
          <p className="shrink-0 text-[26px] font-bold leading-none text-emerald-deep">{completion.percent}%</p>
        </div>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completion.percent}
          aria-label="Profile completion"
          className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100"
        >
          <div
            className="h-full rounded-full bg-emerald transition-[width] duration-500"
            style={{ width: `${completion.percent}%` }}
          />
        </div>

        {completion.missing.length === 0 ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-emerald/[0.08] px-4 py-3 text-[12px] leading-relaxed text-emerald-deep">
            <Check aria-hidden="true" size={15} strokeWidth={2} className="mt-0.5 shrink-0" />
            <p>
              No missing required information. SIWES placement details become required after an organization is
              assigned.
            </p>
          </div>
        ) : (
          <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-amber-50 px-4 py-3 text-[12px] leading-relaxed text-status-warning-dark">
            <CircleAlert aria-hidden="true" size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
            <p>
              {completion.missing.length} of {completion.totalCount} sections still need details:
              {' '}
              {completion.missing.map((id) => PROFILE_SECTION_LABELS[id]).join(', ')}. Use the Edit section buttons
              below to update them.
            </p>
          </div>
        )}
      </section>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <SectionCard
          title={sectionTitle('personal')}
          icon={SECTION_ICONS.personal}
          badgeLabel={badgeFor('personal').label}
          badgeTone={badgeFor('personal').tone}
          onEdit={() => openSection('personal')}
        >
          <p className="truncate font-semibold text-oxford" title={data.fullName || undefined}>
            {data.fullName || 'Name not added'}
          </p>
          <p className="mt-1 text-ink-secondary">{personalDescription}</p>
        </SectionCard>

        <SectionCard
          title={sectionTitle('contact')}
          icon={SECTION_ICONS.contact}
          badgeLabel={badgeFor('contact').label}
          badgeTone={badgeFor('contact').tone}
          onEdit={() => openSection('contact')}
        >
          <p className="truncate font-semibold text-oxford" title={data.email || undefined}>
            {data.email || 'Email not available'}
          </p>
          <p className="mt-1 text-ink-secondary">{contactDescription}</p>
        </SectionCard>

        <SectionCard
          title={sectionTitle('academic')}
          icon={SECTION_ICONS.academic}
          badgeLabel={badgeFor('academic').label}
          badgeTone={badgeFor('academic').tone}
          onEdit={() => openSection('academic')}
        >
          <p className="truncate font-semibold text-oxford" title={data.institution || undefined}>
            {data.institution || 'Institution not added'}
          </p>
          <p className="mt-1 truncate text-ink-secondary" title={academicLine || undefined}>
            {academicLine || 'Course and level not added'}
          </p>
        </SectionCard>

        <SectionCard
          title={sectionTitle('skills')}
          icon={SECTION_ICONS.skills}
          badgeLabel={badgeFor('skills').label}
          badgeTone={badgeFor('skills').tone}
          onEdit={() => openSection('skills')}
        >
          {data.interests.length > 0 ? (
            <ul className="flex flex-wrap gap-2" aria-label="Skills and interests">
              {data.interests.map((interest) => (
                <li
                  key={interest}
                  className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-[11.5px] font-medium leading-none text-oxford"
                >
                  {interest}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-ink-secondary">No skills or interests added yet.</p>
          )}
        </SectionCard>

        <SectionCard
          title={sectionTitle('cv')}
          icon={SECTION_ICONS.cv}
          badgeLabel={badgeFor('cv').label}
          badgeTone={badgeFor('cv').tone}
          onEdit={() => openSection('cv')}
        >
          <p className="truncate font-semibold text-oxford" title={cvFileName || undefined}>
            {cvFileName || 'No CV uploaded yet'}
          </p>
          <p className="mt-1 text-ink-secondary">
            {completion.complete.cv ? 'PDF uploaded and CV link added.' : 'Upload your CV to finish this section.'}
          </p>
        </SectionCard>

        <SectionCard
          title={sectionTitle('siwes')}
          icon={SECTION_ICONS.siwes}
          badgeLabel={badgeFor('siwes').label}
          badgeTone={badgeFor('siwes').tone}
          onEdit={() => openSection('siwes')}
        >
          {completion.siwesAssigned ? (
            <>
              <p className="truncate font-semibold text-oxford" title={data.siwesOrganization}>
                {data.siwesOrganization}
              </p>
              <p className="mt-1 text-ink-secondary">
                {completion.complete.siwes
                  ? [data.siwesStartDate, data.siwesSupervisor].filter(Boolean).join(' · ')
                  : 'Some placement details are missing. Contact your organization to update them.'}
              </p>
            </>
          ) : (
            <p className="text-ink-secondary">
              Placement organization, dates and supervisor details will appear after assignment.
            </p>
          )}
        </SectionCard>
      </div>

      {editing ? (
        <EditSectionModal
          key={editing}
          section={editing}
          data={data}
          onClose={() => setEditing(null)}
          onSaved={handleSaved}
        />
      ) : null}
    </div>
  );
}
