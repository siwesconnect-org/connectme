import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { LoaderCircle, X } from 'lucide-react';
import { AuthAlert } from '../../../components/auth/AuthAlert';
import { AuthInput } from '../../../components/auth/AuthInput';
import { SelectField } from '../../../components/auth/SelectField';
import { NIGERIA_STATES, getCitiesForState } from '../../../data/nigeriaLocations';
import { patchStudentProfile } from '../../../services/authApi';
import { ACADEMIC_LEVELS, INTEREST_OPTIONS, InterestChips } from '../../auth/register';
import type { ProfileSectionId, StudentProfileData } from './profileCompletion';
import { isValidPhone, splitLocation } from './profileCompletion';

const MODAL_TITLES: Record<ProfileSectionId, string> = {
  personal: 'Edit personal details',
  contact: 'Edit contact details',
  academic: 'Edit academic details',
  skills: 'Edit skills & interests',
  cv: 'Edit CV / Resume',
  siwes: 'Edit SIWES information',
};

type EditSectionModalProps = {
  section: ProfileSectionId;
  data: StudentProfileData;
  onClose: () => void;
  onSaved: (profile: Record<string, unknown>) => void;
};

export function EditSectionModal({ section, data, onClose, onSaved }: EditSectionModalProps) {
  const initialLocation = splitLocation(data.location);

  const [fullName, setFullName] = useState(data.fullName);
  const [phone, setPhone] = useState(data.phone);
  const [stateName, setStateName] = useState(initialLocation.state);
  const [city, setCity] = useState(initialLocation.city);
  const [institution, setInstitution] = useState(data.institution);
  const [department, setDepartment] = useState(data.department);
  const [areaOfStudy, setAreaOfStudy] = useState(data.areaOfStudy);
  const [academicLevel, setAcademicLevel] = useState(
    ACADEMIC_LEVELS.includes(data.academicLevel) ? data.academicLevel : '',
  );
  const [interests, setInterests] = useState<string[]>(data.interests);

  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const title = MODAL_TITLES[section];
  const cities = getCitiesForState(stateName);
  const editable = section === 'personal' || section === 'contact' || section === 'academic' || section === 'skills';

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !saving) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, saving]);

  const errors: Partial<Record<'fullName' | 'phone' | 'state' | 'city' | 'institution' | 'department' | 'areaOfStudy' | 'academicLevel' | 'interests', string>> = {};
  if (section === 'personal') {
    if (!fullName.trim()) errors.fullName = 'Enter your full name.';
  }
  if (section === 'contact') {
    if (!phone.trim()) errors.phone = 'Enter your phone number.';
    else if (phone.replace(/\D/g, '').length > 11) {
      errors.phone = 'Phone number must not be more than 11 digits.';
    } else if (!isValidPhone(phone)) errors.phone = 'Enter a valid phone number.';
    if (!stateName) errors.state = 'Select your preferred state.';
    if (!city) errors.city = 'Select your preferred city.';
  }
  if (section === 'academic') {
    if (!institution.trim()) errors.institution = 'Enter your institution.';
    if (!department.trim()) errors.department = 'Enter your department.';
    if (!areaOfStudy.trim()) errors.areaOfStudy = 'Enter your area of study.';
    if (!academicLevel) errors.academicLevel = 'Select your academic level.';
  }
  if (section === 'skills') {
    if (interests.length === 0) errors.interests = 'Select at least one skill or interest.';
  }
  const hasErrors = Object.keys(errors).length > 0;
  const errorFor = (field: keyof typeof errors) => (submitted ? (errors[field] ?? null) : null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (!editable || hasErrors || saving) return;

    setSaving(true);
    setSaveError(null);
    try {
      let updated: Record<string, unknown>;
      if (section === 'personal') {
        updated = await patchStudentProfile({ fullName: fullName.trim() });
      } else if (section === 'contact') {
        updated = await patchStudentProfile({
          phone: phone.trim(),
          preferredLocation: `${city}, ${stateName}`,
        });
      } else if (section === 'academic') {
        updated = await patchStudentProfile({
          institution: institution.trim(),
          department: department.trim(),
          areaOfStudy: areaOfStudy.trim(),
          academicLevel,
        });
      } else {
        updated = await patchStudentProfile({ interests });
      }
      onSaved(updated);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Could not save your changes. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Close dialog"
        onClick={() => {
          if (!saving) onClose();
        }}
        className="absolute inset-0 cursor-default bg-slate-900/50"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-section-modal-title"
        className="relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-2xl bg-white shadow-xl sm:max-w-lg sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-divider px-5 py-4 sm:px-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-deep">
              Profile completion
            </p>
            <h2
              id="profile-section-modal-title"
              className="mt-1 text-[17px] font-semibold leading-tight text-oxford"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close"
            className="rounded-lg p-1.5 text-ink-secondary transition-colors hover:bg-page hover:text-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 disabled:opacity-60"
          >
            <X aria-hidden="true" size={18} strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
            {saveError ? (
              <AuthAlert variant="error" className="mb-4">
                {saveError}
              </AuthAlert>
            ) : null}

            {section === 'personal' ? (
              <div className="flex flex-col gap-4">
                <AuthAlert variant="info">
                  Bio, photo, date of birth and gender cannot be saved yet. They need backend support. You can
                  update your full name now.
                </AuthAlert>
                <AuthInput
                  id="profile-personal-full-name"
                  name="fullName"
                  type="text"
                  label="Full name"
                  placeholder="e.g. Adaeze Okafor"
                  autoComplete="name"
                  value={fullName}
                  error={errorFor('fullName')}
                  disabled={saving}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    setSaveError(null);
                  }}
                />
              </div>
            ) : null}

            {section === 'contact' ? (
              <div className="flex flex-col gap-4">
                <AuthInput
                  id="profile-contact-email"
                  name="email"
                  type="email"
                  label="Email address"
                  value={data.email}
                  disabled
                  readOnly
                />
                <AuthInput
                  id="profile-contact-phone"
                  name="phone"
                  type="tel"
                  label="Phone number"
                  placeholder="09025968416"
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={11}
                  value={phone}
                  error={errorFor('phone')}
                  disabled={saving}
                  onChange={(event) => {
                    setPhone(event.target.value.replace(/\D/g, '').slice(0, 11));
                    setSaveError(null);
                  }}
                />
                <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                  <SelectField
                    id="profile-contact-state"
                    name="state"
                    label="Preferred state"
                    placeholder="Select state"
                    options={NIGERIA_STATES}
                    value={stateName}
                    error={errorFor('state')}
                    disabled={saving}
                    onChange={(event) => {
                      setStateName(event.target.value);
                      setCity('');
                      setSaveError(null);
                    }}
                  />
                  <SelectField
                    id="profile-contact-city"
                    name="city"
                    label="Preferred city"
                    placeholder={stateName ? 'Select city' : 'Select state first'}
                    options={cities}
                    value={city}
                    error={errorFor('city')}
                    disabled={saving || !stateName}
                    onChange={(event) => {
                      setCity(event.target.value);
                      setSaveError(null);
                    }}
                  />
                </div>
              </div>
            ) : null}

            {section === 'academic' ? (
              <div className="flex flex-col gap-4">
                <AuthInput
                  id="profile-academic-institution"
                  name="institution"
                  type="text"
                  label="Institution"
                  placeholder="e.g. University of Benin"
                  autoComplete="organization"
                  value={institution}
                  error={errorFor('institution')}
                  disabled={saving}
                  onChange={(event) => {
                    setInstitution(event.target.value);
                    setSaveError(null);
                  }}
                />
                <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                  <AuthInput
                    id="profile-academic-department"
                    name="department"
                    type="text"
                    label="Department"
                    placeholder="e.g. Computer Science"
                    value={department}
                    error={errorFor('department')}
                    disabled={saving}
                    onChange={(event) => {
                      setDepartment(event.target.value);
                      setSaveError(null);
                    }}
                  />
                  <AuthInput
                    id="profile-academic-area-of-study"
                    name="areaOfStudy"
                    type="text"
                    label="Area of study"
                    placeholder="e.g. Software Engineering"
                    value={areaOfStudy}
                    error={errorFor('areaOfStudy')}
                    disabled={saving}
                    onChange={(event) => {
                      setAreaOfStudy(event.target.value);
                      setSaveError(null);
                    }}
                  />
                </div>
                <SelectField
                  id="profile-academic-level"
                  name="academicLevel"
                  label="Academic level"
                  placeholder="Select level"
                  options={ACADEMIC_LEVELS}
                  value={academicLevel}
                  error={errorFor('academicLevel')}
                  disabled={saving}
                  onChange={(event) => {
                    setAcademicLevel(event.target.value);
                    setSaveError(null);
                  }}
                />
              </div>
            ) : null}

            {section === 'skills' ? (
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className="text-[13px] font-medium text-ink">Skills & interests</label>
                  <span
                    className={`text-[12px] ${
                      interests.length > 0 ? 'font-semibold text-emerald-deep' : 'text-ink-secondary'
                    }`}
                  >
                    {interests.length > 0 ? `${interests.length} selected` : 'Select 1 or more'}
                  </span>
                </div>
                <InterestChips
                  options={INTEREST_OPTIONS}
                  value={interests}
                  error={Boolean(errorFor('interests'))}
                  onChange={(next) => {
                    setInterests(next);
                    setSaveError(null);
                  }}
                />
                {errorFor('interests') ? (
                  <p role="alert" className="mt-2 text-[12px] text-status-error">
                    {errorFor('interests')}
                  </p>
                ) : null}
              </div>
            ) : null}

            {section === 'cv' ? (
              <div className="flex flex-col gap-4">
                <AuthAlert variant="info">
                  CV upload is not connected yet. The current API has no endpoint for CV files, so uploads
                  cannot be saved. This section is ready to connect when backend support is added.
                </AuthAlert>
                {data.cvFileName || data.cvUrl ? (
                  <p className="text-[13px] text-ink-secondary">
                    Current file: <span className="font-semibold text-oxford">{data.cvFileName || data.cvUrl}</span>
                  </p>
                ) : (
                  <p className="text-[13px] text-ink-secondary">No CV is saved on your profile yet.</p>
                )}
              </div>
            ) : null}

            {section === 'siwes' ? (
              <div className="flex flex-col gap-4">
                <AuthAlert variant="info">
                  SIWES placement details are added after an organization assigns you. When a placement is
                  confirmed, your organization, start date, duration and supervisor will appear here.
                </AuthAlert>
                {data.siwesOrganization ? (
                  <dl className="grid grid-cols-1 gap-2 text-[13px] sm:grid-cols-2">
                    <div>
                      <dt className="text-ink-secondary">Organization</dt>
                      <dd className="font-semibold text-oxford">{data.siwesOrganization}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-secondary">Start date</dt>
                      <dd className="font-semibold text-oxford">{data.siwesStartDate || 'Not added'}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-secondary">Duration (months)</dt>
                      <dd className="font-semibold text-oxford">{data.siwesDurationMonths || 'Not added'}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-secondary">Supervisor</dt>
                      <dd className="font-semibold text-oxford">{data.siwesSupervisor || 'Not added'}</dd>
                    </div>
                  </dl>
                ) : (
                  <p className="text-[13px] leading-relaxed text-ink-secondary">
                    Placement pending. No organization has been assigned to you yet.
                  </p>
                )}
              </div>
            ) : null}
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-divider px-5 py-4 sm:px-6">
            {editable ? (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  disabled={saving}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-divider bg-white px-4 text-[13px] font-semibold text-oxford transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-oxford px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#00295a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-oxford/60"
                >
                  {saving ? (
                    <>
                      <LoaderCircle aria-hidden="true" size={15} strokeWidth={1.75} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save changes'
                  )}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-oxford px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#00295a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
              >
                Close
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
