import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Bell, Briefcase, UserPlus } from 'lucide-react';
import { AuthInput } from '../../components/auth/AuthInput';
import { SelectField } from '../../components/auth/SelectField';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { navigate } from '../../router';
import { NIGERIA_STATES, getCitiesForState } from '../../data/nigeriaLocations';
import { getStoredAuth } from '../../services/api';
import { updateStudentProfile } from '../../services/authApi';
import {
  ACADEMIC_LEVELS,
  INTEREST_OPTIONS,
  InterestChips,
  StudentAuthLayout,
  StudentField,
  StudentPortalBadge,
} from './register';

const BRAND = {
  headline: 'Finish your profile to start your SIWES journey.',
  description:
    'Add the details organizations need to review your applications. You can update them later from your dashboard.',
  features: [
    {
      icon: UserPlus,
      title: 'Complete your student profile',
      description: 'Tell us your institution, department, and interests so applications are quick.',
    },
    {
      icon: Briefcase,
      title: 'Apply to reviewed openings',
      description: 'Explore active SIWES listings from organizations verified on SIWES Connect.',
    },
    {
      icon: Bell,
      title: 'Stay updated at every step',
      description: 'Receive clear updates as applications move from Submitted to Accepted.',
    },
  ],
};

type FieldName =
  | 'fullName'
  | 'phone'
  | 'institution'
  | 'department'
  | 'academicLevel'
  | 'areaOfStudy'
  | 'state'
  | 'city'
  | 'interests'
  | 'terms';
type FieldErrors = Partial<Record<FieldName, string>>;

function isValidPhone(raw: string): boolean {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 11) return false;
  if (digits.startsWith('234')) digits = digits.slice(3);
  else if (digits.startsWith('0')) digits = digits.slice(1);
  return digits.length === 10;
}

export function StudentCompleteProfile() {
  const [stored] = useState(() => getStoredAuth());
  const profile = stored?.profile ?? {};

  const initialLocation =
    typeof profile.preferred_location === 'string' ? profile.preferred_location : '';
  const locationParts = initialLocation.split(',').map((part) => part.trim());
  const initialCity = locationParts.length >= 2 ? locationParts.slice(0, -1).join(', ') : '';
  const initialCandidateState = locationParts.length >= 2 ? locationParts[locationParts.length - 1] : '';
  const initialLocationState =
    initialCandidateState && NIGERIA_STATES.includes(initialCandidateState)
      ? initialCandidateState
      : '';
  const initialCityValue =
    initialLocationState && getCitiesForState(initialLocationState).includes(initialCity)
      ? initialCity
      : '';

  const [fullName, setFullName] = useState(
    typeof profile.full_name === 'string' ? profile.full_name : '',
  );
  const [phone, setPhone] = useState(
    typeof profile.phone_number === 'string' ? profile.phone_number : '',
  );
  const [institution, setInstitution] = useState(
    typeof profile.institution === 'string' ? profile.institution : '',
  );
  const [department, setDepartment] = useState(
    typeof profile.department === 'string' ? profile.department : '',
  );
  const [academicLevel, setAcademicLevel] = useState(
    typeof profile.academic_level === 'string' ? profile.academic_level : '',
  );
  const [areaOfStudy, setAreaOfStudy] = useState(
    typeof profile.area_of_study === 'string' ? profile.area_of_study : '',
  );
  const [stateName, setStateName] = useState(initialLocationState);
  const [city, setCity] = useState(initialCityValue);
  const [interests, setInterests] = useState<string[]>(
    Array.isArray(profile.areas_of_interest)
      ? (profile.areas_of_interest as unknown[]).filter(
          (item): item is string => typeof item === 'string' && item.trim().length > 0,
        )
      : [],
  );
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const cities = getCitiesForState(stateName);

  useEffect(() => {
    if (!stored || stored.user.role !== 'STUDENT') {
      navigate('/student/login');
      return;
    }
    if (stored.profileCompleted) {
      navigate('/student/dashboard');
    }
  }, [stored]);

  const errors: FieldErrors = {};
  if (!fullName.trim()) errors.fullName = 'Enter your full name.';
  if (!phone.trim()) errors.phone = 'Enter your phone number.';
  else if (phone.replace(/\D/g, '').length > 11) errors.phone = 'Phone number must not be more than 11 digits.';
  else if (!isValidPhone(phone)) errors.phone = 'Enter a valid phone number.';
  if (!institution.trim()) errors.institution = 'Enter your institution.';
  if (!department.trim()) errors.department = 'Enter your department.';
  if (!academicLevel) errors.academicLevel = 'Select your academic level.';
  if (!areaOfStudy.trim()) errors.areaOfStudy = 'Enter your area of study.';
  if (!stateName) errors.state = 'Select your preferred state.';
  if (!city) errors.city = 'Select your preferred city.';
  if (interests.length === 0) errors.interests = 'Select at least one area of interest.';
  if (!termsAccepted) errors.terms = 'Please accept the Terms and Privacy Policy.';

  const isValid = Object.keys(errors).length === 0;

  const markTouched = (field: FieldName) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };
  const errorFor = (field: FieldName) =>
    touched[field] ? (errors[field] ?? null) : null;

  useEffect(() => {
    if (!stored) return;
    window.scrollTo({ top: 0 });
  }, [stored]);

  if (!stored) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({
      fullName: true,
      phone: true,
      institution: true,
      department: true,
      academicLevel: true,
      areaOfStudy: true,
      state: true,
      city: true,
      interests: true,
      terms: true,
    });
    if (!isValid || loading) {
      if (!isValid) setSubmitError('Please complete the highlighted profile fields to continue.');
      return;
    }

    setSubmitError(null);
    setLoading(true);
    try {
      await updateStudentProfile({
        fullName: fullName.trim(),
        phone: phone.trim(),
        institution: institution.trim(),
        department: department.trim(),
        academicLevel,
        areaOfStudy: areaOfStudy.trim(),
        preferredLocation: `${city}, ${stateName}`,
        interests,
      });
      navigate('/student/dashboard');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Could not save your profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <StudentAuthLayout {...BRAND} width="wide">
      <StudentPortalBadge />

      <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
        Complete your profile
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
        Your Google account is connected. Add the remaining details to unlock your dashboard.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
        {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

        <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
          <StudentField>
            <AuthInput
              id="student-complete-full-name"
              name="fullName"
              type="text"
              label="Full name"
              placeholder="e.g. Stella Okafor"
              autoComplete="name"
              value={fullName}
              error={errorFor('fullName')}
              disabled={loading}
              onChange={(event) => {
                setFullName(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('fullName')}
            />
          </StudentField>

          <StudentField>
            <AuthInput
              id="student-complete-email"
              name="email"
              type="email"
              label="Email address"
              value={stored.user.email}
              disabled
              readOnly
            />
          </StudentField>

          <StudentField>
            <AuthInput
              id="student-complete-phone"
              name="phone"
              type="tel"
              label="Phone number"
              placeholder="09025968416"
              autoComplete="tel"
              inputMode="tel"
              maxLength={11}
              value={phone}
              error={errorFor('phone')}
              disabled={loading}
              onChange={(event) => {
                setPhone(event.target.value.replace(/\D/g, '').slice(0, 11));
                setSubmitError(null);
              }}
              onBlur={() => markTouched('phone')}
            />
          </StudentField>

          <StudentField>
            <AuthInput
              id="student-complete-institution"
              name="institution"
              type="text"
              label="Institution"
              placeholder="University of Uyo"
              autoComplete="organization"
              value={institution}
              error={errorFor('institution')}
              disabled={loading}
              onChange={(event) => {
                setInstitution(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('institution')}
            />
          </StudentField>

          <StudentField>
            <AuthInput
              id="student-complete-department"
              name="department"
              type="text"
              label="Department"
              placeholder="e.g. Computer Science"
              value={department}
              error={errorFor('department')}
              disabled={loading}
              onChange={(event) => {
                setDepartment(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('department')}
            />
          </StudentField>

          <StudentField>
            <SelectField
              id="student-complete-academic-level"
              name="academicLevel"
              label="Academic level"
              placeholder="Select level"
              options={ACADEMIC_LEVELS}
              value={academicLevel}
              error={errorFor('academicLevel')}
              disabled={loading}
              onChange={(event) => {
                setAcademicLevel(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('academicLevel')}
            />
          </StudentField>

          <StudentField>
            <AuthInput
              id="student-complete-area-of-study"
              name="areaOfStudy"
              type="text"
              label="Area of study"
              placeholder="e.g. Software Engineering"
              value={areaOfStudy}
              error={errorFor('areaOfStudy')}
              disabled={loading}
              onChange={(event) => {
                setAreaOfStudy(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('areaOfStudy')}
            />
          </StudentField>

          <StudentField>
            <SelectField
              id="student-complete-state"
              name="state"
              label="Preferred state"
              placeholder="Select state"
              options={NIGERIA_STATES}
              value={stateName}
              error={errorFor('state')}
              disabled={loading}
              onChange={(event) => {
                setStateName(event.target.value);
                setCity('');
                setTouched((current) => ({ ...current, city: false }));
                setSubmitError(null);
              }}
              onBlur={() => markTouched('state')}
            />
          </StudentField>

          <StudentField>
            <SelectField
              id="student-complete-city"
              name="city"
              label="Preferred city"
              placeholder={stateName ? 'Select city' : 'Select state first'}
              options={cities}
              value={city}
              error={errorFor('city')}
              disabled={loading || !stateName}
              onChange={(event) => {
                setCity(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('city')}
            />
          </StudentField>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label className="text-[15px] text-oxford">Areas of interest</label>
            <span
              className={`text-[13px] ${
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
              markTouched('interests');
              setSubmitError(null);
            }}
          />
          {errorFor('interests') ? (
            <p role="alert" className="mt-2 text-[13px] text-status-error">
              {errorFor('interests')}
            </p>
          ) : null}
        </div>

        <div>
          <div className="flex items-start gap-3">
            <input
              id="student-complete-terms"
              name="terms"
              type="checkbox"
              checked={termsAccepted}
              disabled={loading}
              onChange={(event) => {
                setTermsAccepted(event.target.checked);
                markTouched('terms');
                setSubmitError(null);
              }}
              aria-invalid={errorFor('terms') ? true : undefined}
              aria-describedby={errorFor('terms') ? 'student-complete-terms-error' : undefined}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-inputborder accent-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed"
            />
            <p className="text-[15px] leading-relaxed text-ink">
              <label htmlFor="student-complete-terms" className="cursor-pointer">
                I agree to the
              </label>{' '}
              <span className="font-semibold text-oxford">Terms of Service</span> and{' '}
              <span className="font-semibold text-oxford">Privacy Policy</span>.
            </p>
          </div>
          {errorFor('terms') ? (
            <p id="student-complete-terms-error" role="alert" className="mt-2 text-[13px] text-status-error">
              {errorFor('terms')}
            </p>
          ) : null}
        </div>

        <PrimaryButton
          type="submit"
          loading={loading}
          loadingLabel="Saving profile..."
          disabled={!isValid || loading}
          withArrow={false}
          className="h-12 text-[15px]"
        >
          Complete Profile
        </PrimaryButton>
      </form>
    </StudentAuthLayout>
  );
}
