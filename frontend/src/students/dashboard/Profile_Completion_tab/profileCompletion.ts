import { NIGERIA_STATES, getCitiesForState } from '../../../data/nigeriaLocations';

export type ProfileSectionId = 'personal' | 'contact' | 'academic' | 'skills' | 'cv' | 'siwes';

export const PROFILE_SECTION_IDS: ProfileSectionId[] = [
  'personal',
  'contact',
  'academic',
  'skills',
  'cv',
  'siwes',
];

export const PROFILE_SECTION_LABELS: Record<ProfileSectionId, string> = {
  personal: 'Personal',
  contact: 'Contact',
  academic: 'Academic',
  skills: 'Skills & interests',
  cv: 'CV / Resume',
  siwes: 'SIWES information',
};

export type StudentProfileData = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  institution: string;
  department: string;
  areaOfStudy: string;
  academicLevel: string;
  interests: string[];
  avatarUrl: string | null;
  dateOfBirth: string;
  gender: string;
  bio: string;
  cvUrl: string;
  cvFileName: string;
  siwesOrganization: string;
  siwesStartDate: string;
  siwesDurationMonths: string;
  siwesSupervisor: string;
};

export type ProfileCompletion = {
  complete: Record<ProfileSectionId, boolean>;
  completedCount: number;
  totalCount: number;
  percent: number;
  missing: ProfileSectionId[];
  siwesAssigned: boolean;
};

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Maps the raw profile record from the API or stored session to display-safe values. */
export function toProfileData(profile: Record<string, unknown>, email: string): StudentProfileData {
  const rawInterests = Array.isArray(profile.areas_of_interest) ? profile.areas_of_interest : [];
  const interests = rawInterests.map((item) => text(item)).filter((item) => item.length > 0);
  const cvUrl = text(profile.cv_url) || text(profile.resume_url);

  return {
    fullName: text(profile.full_name),
    email,
    phone: text(profile.phone_number),
    location: text(profile.preferred_location),
    institution: text(profile.institution),
    department: text(profile.department),
    areaOfStudy: text(profile.area_of_study),
    academicLevel: text(profile.academic_level),
    interests,
    avatarUrl: text(profile.avatar_url) || null,
    bio: text(profile.bio),
    dateOfBirth: text(profile.date_of_birth),
    gender: text(profile.gender),
    cvUrl,
    cvFileName: text(profile.cv_filename) || text(profile.cv_file_name),
    siwesOrganization: text(profile.siwes_organization) || text(profile.placement_organization),
    siwesStartDate: text(profile.siwes_start_date),
    siwesDurationMonths: String(profile.siwes_duration_months ?? '').trim(),
    siwesSupervisor: text(profile.siwes_supervisor),
  };
}

/**
 * Calculates completion for each of the six profile sections.
 * SIWES placement details are optional until an organization is assigned.
 */
export function computeCompletion(data: StudentProfileData): ProfileCompletion {
  const siwesAssigned = Boolean(data.siwesOrganization);
  const siwesDetailsComplete = Boolean(data.siwesStartDate && data.siwesSupervisor);

  const complete: Record<ProfileSectionId, boolean> = {
    personal: Boolean(data.fullName),
    contact: Boolean(data.phone && data.location),
    academic: Boolean(data.institution && (data.department || data.areaOfStudy) && data.academicLevel),
    skills: data.interests.length > 0,
    cv: Boolean(data.cvUrl || data.cvFileName),
    siwes: !siwesAssigned || siwesDetailsComplete,
  };

  const completedCount = PROFILE_SECTION_IDS.filter((id) => complete[id]).length;
  const totalCount = PROFILE_SECTION_IDS.length;

  return {
    complete,
    completedCount,
    totalCount,
    percent: Math.round((completedCount / totalCount) * 100),
    missing: PROFILE_SECTION_IDS.filter((id) => !complete[id]),
    siwesAssigned,
  };
}

/** Returns a file name for display when only a CV link exists. */
export function displayCvFileName(data: StudentProfileData): string {
  if (data.cvFileName) return data.cvFileName;
  if (!data.cvUrl) return '';
  const withoutQuery = data.cvUrl.split(/[?#]/)[0];
  const segment = withoutQuery.split('/').filter(Boolean).pop();
  return segment ? decodeURIComponent(segment) : data.cvUrl;
}

/** Splits a stored "City, State" location into a state and city pair that exists in the data lists. */
export function splitLocation(location: string): { state: string; city: string } {
  const parts = location.split(',').map((part) => part.trim()).filter(Boolean);
  if (parts.length < 2) return { state: '', city: '' };
  const state = parts[parts.length - 1];
  const city = parts.slice(0, -1).join(', ');
  if (!NIGERIA_STATES.includes(state)) return { state: '', city: '' };
  if (!getCitiesForState(state).includes(city)) return { state, city: '' };
  return { state, city };
}

export function isValidPhone(raw: string): boolean {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 11) return false;
  if (digits.startsWith('234')) digits = digits.slice(3);
  else if (digits.startsWith('0')) digits = digits.slice(1);
  return digits.length === 10;
}
