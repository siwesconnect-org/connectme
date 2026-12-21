import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Bell, Briefcase, Check, Plus, UserPlus } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AuthInput } from '../../components/auth/AuthInput';
import { PasswordInput } from '../../components/auth/PasswordInput';
import { SelectField } from '../../components/auth/SelectField';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { BackNavigation } from '../../components/auth/BackNavigation';
import { Link } from '../../components/Link';
import { navigate } from '../../router';

/* -------------------------------------------------------------------------- */
/* Student auth layout (shared look for all student auth pages)               */
/* -------------------------------------------------------------------------- */

type BrandFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type StudentAuthLayoutProps = {
  headline: string;
  description: string;
  features: BrandFeature[];
  width?: 'narrow' | 'wide';
  children: ReactNode;
};

function StudentBrandLogo({ tone = 'onDark', size = 'md' }: { tone?: 'onDark' | 'onLight'; size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'h-10 w-10 rounded-[10px] text-sm' : 'h-9 w-9 rounded-[10px] text-[13px]';
  const label = size === 'lg' ? 'text-[19px]' : 'text-[17px]';
  const boxColor = tone === 'onDark' ? 'bg-emerald text-white' : 'bg-oxford text-white';
  const textColor = tone === 'onDark' ? 'text-white' : 'text-oxford';

  return (
    <Link
      to="/"
      aria-label="SIWES Connect — Student Portal"
      className={`inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 ${
        tone === 'onDark' ? 'focus-visible:ring-offset-oxford' : ''
      }`}
    >
      <span aria-hidden="true" className={`flex shrink-0 items-center justify-center font-bold tracking-tight ${box} ${boxColor}`}>
        SC
      </span>
      <span className={`font-semibold leading-none tracking-[-0.01em] ${textColor} ${label}`}>SIWES Connect</span>
    </Link>
  );
}

function StudentAuthLayout({
  headline,
  description,
  features,
  width = 'narrow',
  children,
}: StudentAuthLayoutProps) {
  const columnWidth = width === 'wide' ? 'max-w-[536px]' : 'max-w-[448px]';

  return (
    <div className="flex min-h-screen w-full flex-col bg-white font-auth text-ink lg:grid lg:min-h-screen lg:grid-cols-[45%_55%]">
      {/* Desktop brand panel */}
      <aside className="relative hidden h-full overflow-hidden bg-oxford text-white lg:flex lg:flex-col">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_100%_0%,rgba(22,163,106,0.16)_0%,transparent_55%),radial-gradient(90%_80%_at_0%_100%,rgba(8,84,92,0.42)_0%,transparent_62%)]" />
          <div className="brand-circle -left-40 -top-52 h-[520px] w-[520px]" />
          <div className="brand-circle -right-80 top-8 h-[680px] w-[680px]" />
          <div className="brand-circle -bottom-64 -left-28 h-[520px] w-[520px]" />
        </div>

        <div className="relative z-10 px-10 pt-10 xl:pt-11">
          <StudentBrandLogo />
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
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <li key={feature.title} className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald/25 bg-emerald/15 text-emerald"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold leading-snug text-white">{feature.title}</h2>
                    <p className="mt-1 text-[15px] leading-[1.55] text-slate-300/75">{feature.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <footer className="relative z-10 px-10 pb-8">
          <div className="flex items-center justify-between gap-4 text-xs">
            <span className="text-slate-400/90">© 2026 SIWES Connect</span>
            <span className="text-slate-300/80">Student Portal</span>
          </div>
        </footer>
      </aside>

      {/* Mobile header */}
      <header className="flex items-center justify-between gap-3 border-b border-divider bg-white px-5 py-4 lg:hidden">
        <StudentBrandLogo tone="onLight" size="lg" />
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-md py-1 text-[15px] font-medium text-ink-secondary transition-colors hover:text-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
        >
          <ArrowLeft aria-hidden="true" size={18} strokeWidth={1.5} />
          Home
        </Link>
      </header>

      <main className="flex min-h-0 w-full flex-1 flex-col bg-white lg:min-h-screen">
        <div className="hidden px-5 pt-6 sm:px-8 lg:block lg:px-10 lg:pt-9">
          <BackNavigation to="/" label="Back to Home" />
        </div>

        <div className="flex flex-1 items-center">
          <div className={`mx-auto w-full ${columnWidth} px-5 py-8 sm:px-8 sm:py-10 lg:px-6 lg:py-8`}>
            {children}
          </div>
        </div>

        <footer className="border-t border-divider bg-page px-5 py-5 text-center lg:hidden">
          <p className="text-[15px] font-semibold text-emerald-deep">Connect • Apply • Get Placed</p>
          <p className="mt-0.5 text-[13px] text-ink-secondary">© 2026 SIWES Connect</p>
        </footer>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Student visual helpers                                                     */
/* -------------------------------------------------------------------------- */

function StudentPortalBadge() {
  return (
    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 text-[13px] font-semibold text-oxford">
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
        <path d="M22 10v6" />
        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </svg>
      Student Portal
    </span>
  );
}

/** Wraps shared auth inputs so labels, heights and error text follow the student design. */
function StudentField({ children }: { children: ReactNode }) {
  return (
    <div className="[&_label]:text-[15px] [&_label]:font-normal [&_label]:text-oxford [&_input]:h-[46px] [&_select]:h-[46px] [&_p[role=alert]]:mt-2 [&_p[role=alert]]:text-[13px] [&_p[role=alert]>svg]:hidden">
      {children}
    </div>
  );
}

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function GoogleAuthButton({
  onClick,
  loading = false,
  disabled = false,
}: {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-divider bg-white px-5 text-[15px] font-medium text-ink transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-slate-100 disabled:text-ink-muted disabled:opacity-80"
    >
      <GoogleMark />
      <span>Continue with Google</span>
    </button>
  );
}

function EmailDivider({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="h-px flex-1 bg-divider" />
      <span className="text-[13px] text-ink-secondary">{children}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-divider" />
    </div>
  );
}

function StepProgress({ step }: { step: 1 | 2 }) {
  return (
    <div className="mt-7">
      <div className="flex items-center justify-between gap-3 text-[13px]">
        <p className="text-oxford">
          <span className="font-semibold">Step {step} of 2</span>
          {' · '}
          <span>{step === 1 ? 'Account details' : 'Academic profile'}</span>
        </p>
        <p className={step === 2 ? 'font-semibold text-emerald-deep' : 'text-ink-secondary'}>
          {step === 1 ? 'Next: Academic profile' : 'Final step'}
        </p>
      </div>
      <div className="mt-2 flex gap-1" aria-hidden="true">
        {step === 2 ? (
          <span className="h-1.5 w-full rounded-full bg-emerald" />
        ) : (
          <>
            <span className="h-1.5 w-1/2 rounded-full bg-oxford" />
            <span className="h-1.5 w-1/2 rounded-full bg-slate-200" />
          </>
        )}
      </div>
    </div>
  );
}

function InterestChips({
  options,
  value,
  onChange,
  error = false,
}: {
  options: string[];
  value: string[];
  onChange: (next: string[]) => void;
  error?: boolean;
}) {
  const [adding, setAdding] = useState(false);
  const [custom, setCustom] = useState('');

  const allOptions = [...options, ...value.filter((item) => !options.includes(item))];
  const base =
    'inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[14px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2';

  const toggle = (item: string) => {
    onChange(value.includes(item) ? value.filter((entry) => entry !== item) : [...value, item]);
  };

  const addCustom = () => {
    const trimmed = custom.trim();
    if (trimmed && !value.includes(trimmed)) onChange([...value, trimmed]);
    setCustom('');
    setAdding(false);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {allOptions.map((item) => {
        const selected = value.includes(item);
        return (
          <button
            key={item}
            type="button"
            aria-pressed={selected}
            onClick={() => toggle(item)}
            className={`${base} ${
              selected
                ? 'border-slate-500 bg-slate-500 font-medium text-white'
                : `bg-white text-ink ${error ? 'border-status-error' : 'border-inputborder hover:border-oxford'}`
            }`}
          >
            {selected ? <Check aria-hidden="true" size={14} strokeWidth={2} /> : null}
            {item}
          </button>
        );
      })}

      {adding ? (
        <input
          autoFocus
          value={custom}
          onChange={(event) => setCustom(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              addCustom();
            }
            if (event.key === 'Escape') {
              setCustom('');
              setAdding(false);
            }
          }}
          onBlur={addCustom}
          placeholder="Add interest"
          aria-label="Add another area of interest"
          className="h-9 w-44 rounded-full border border-inputborder bg-white px-3.5 text-[14px] text-ink placeholder:text-ink-muted focus:border-oxford focus:outline-none focus:ring-2 focus:ring-oxford/10"
        />
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className={`${base} bg-white text-ink-secondary ${
            error ? 'border-status-error' : 'border-inputborder hover:border-oxford'
          }`}
        >
          <Plus aria-hidden="true" size={14} strokeWidth={2} />
          Other
        </button>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Google sign-in + mock student requests                                     */
/* -------------------------------------------------------------------------- */

type GoogleCredentialResponse = { credential: string };
type GoogleMomentNotification = {
  isNotDisplayed?: () => boolean;
  isSkippedMoment?: () => boolean;
  isDismissedMoment?: () => boolean;
};
type GoogleAccountsId = {
  initialize: (config: { client_id: string; callback: (response: GoogleCredentialResponse) => void }) => void;
  prompt: (momentListener?: (notification: GoogleMomentNotification) => void) => void;
};

declare global {
  interface Window {
    google?: { accounts?: { id?: GoogleAccountsId } };
  }
}

const GOOGLE_SCRIPT_ID = 'google-identity-services';
const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {};
/** Set VITE_GOOGLE_CLIENT_ID to use the real Google account chooser. */
const GOOGLE_CLIENT_ID = (env.VITE_GOOGLE_CLIENT_ID ?? '').trim();

const MOCK_GOOGLE_ACCOUNT = { name: 'Stella Okafor', email: 'stella.okafor@gmail.com' };

function readGoogleCredential(credential: string): { name: string; email: string } | null {
  try {
    const payload = credential.split('.')[1];
    if (!payload) return null;
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), '=');
    const binary = window.atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const data = JSON.parse(new TextDecoder().decode(bytes)) as {
      name?: string;
      given_name?: string;
      email?: string;
    };
    if (!data.email) return null;
    return { name: data.name ?? data.given_name ?? data.email.split('@')[0], email: data.email };
  } catch {
    return null;
  }
}

async function mockGoogleSignIn(credential?: string): Promise<{ name: string; email: string }> {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 800));
  if (credential) {
    const profile = readGoogleCredential(credential);
    if (!profile) throw new Error('Could not read your Google account. Please try again.');
    return profile;
  }
  return MOCK_GOOGLE_ACCOUNT;
}

function loadGoogleScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) {
      resolve();
      return;
    }
    const existing = document.getElementById(GOOGLE_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Could not load Google Sign-In.')));
      return;
    }
    const script = document.createElement('script');
    script.id = GOOGLE_SCRIPT_ID;
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not load Google Sign-In.'));
    document.head.appendChild(script);
  });
}

/** Uses the real Google chooser when VITE_GOOGLE_CLIENT_ID is set, otherwise the mock account. */
async function signInWithGoogle(): Promise<{ name: string; email: string } | null> {
  if (!GOOGLE_CLIENT_ID) return mockGoogleSignIn();

  await loadGoogleScript();
  const googleId = window.google?.accounts?.id;
  if (!googleId) return mockGoogleSignIn();

  return new Promise((resolve, reject) => {
    let settled = false;

    googleId.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response) => {
        if (settled) return;
        settled = true;
        mockGoogleSignIn(response.credential)
          .then(resolve)
          .catch((error) => reject(error instanceof Error ? error : new Error('Google sign-in failed. Please try again.')));
      },
    });

    googleId.prompt((notification) => {
      if (settled) return;
      if (notification.isDismissedMoment?.()) {
        settled = true;
        resolve(null);
        return;
      }
      if (notification.isNotDisplayed?.() || notification.isSkippedMoment?.()) {
        settled = true;
        mockGoogleSignIn()
          .then(resolve)
          .catch((error) => reject(error instanceof Error ? error : new Error('Google sign-in failed. Please try again.')));
      }
    });
  });
}

async function registerStudent(_input: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  institution: string;
  department: string;
  academicLevel: string;
  areaOfStudy: string;
  preferredLocation: string;
  interests: string[];
}): Promise<void> {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 800));
}

/* -------------------------------------------------------------------------- */
/* Registration page                                                          */
/* -------------------------------------------------------------------------- */

const REGISTER_BRAND = {
  headline: 'Start your SIWES placement journey today.',
  description:
    'Build your student profile once, apply to reviewed organizations, and follow every update from one dashboard.',
  features: [
    {
      icon: UserPlus,
      title: 'Create your profile once',
      description: 'Save your institution, department, and interests so applying to vacancies is fast.',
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN_LENGTH = 8;

const ACADEMIC_LEVELS = ['100 Level', '200 Level', '300 Level', '400 Level', '500 Level'];

const INTEREST_OPTIONS = [
  'Software Dev',
  'Data Analysis',
  'UI/UX Design',
  'Networking & IT',
  'Electrical',
  'Mechanical & Civil',
  'Lab & Microbiology',
  'Food Science & QA',
  'Finance',
];

type Step = 1 | 2;

type FieldName =
  | 'fullName'
  | 'email'
  | 'phone'
  | 'password'
  | 'confirmPassword'
  | 'institution'
  | 'department'
  | 'academicLevel'
  | 'areaOfStudy'
  | 'preferredLocation'
  | 'interests'
  | 'terms';
type FieldErrors = Partial<Record<FieldName, string>>;

function isValidPhone(raw: string): boolean {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('234')) digits = digits.slice(3);
  else if (digits.startsWith('0')) digits = digits.slice(1);
  return digits.length === 10;
}

export function StudentRegister() {
  const [step, setStep] = useState<Step>(1);

  // Step 1 — account details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Step 2 — academic & training profile
  const [institution, setInstitution] = useState('');
  const [department, setDepartment] = useState('');
  const [academicLevel, setAcademicLevel] = useState('');
  const [areaOfStudy, setAreaOfStudy] = useState('');
  const [preferredLocation, setPreferredLocation] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const busy = loading || googleLoading;

  const stepOneErrors: FieldErrors = {};
  if (!fullName.trim()) stepOneErrors.fullName = 'Enter your full name.';
  if (!email.trim()) stepOneErrors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(email.trim())) stepOneErrors.email = 'Enter a valid email address.';
  if (!phone.trim()) stepOneErrors.phone = 'Enter your phone number.';
  else if (!isValidPhone(phone)) stepOneErrors.phone = 'Enter a valid phone number.';
  if (!password) stepOneErrors.password = 'Enter a password.';
  else if (password.length < PASSWORD_MIN_LENGTH) {
    stepOneErrors.password = `Use at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  if (!confirmPassword) stepOneErrors.confirmPassword = 'Confirm your password.';
  else if (confirmPassword !== password) stepOneErrors.confirmPassword = 'Passwords do not match.';

  const stepTwoErrors: FieldErrors = {};
  if (!institution.trim()) stepTwoErrors.institution = 'Enter your institution.';
  if (!department.trim()) stepTwoErrors.department = 'Enter your department.';
  if (!academicLevel) stepTwoErrors.academicLevel = 'Select your academic level.';
  if (!areaOfStudy.trim()) stepTwoErrors.areaOfStudy = 'Enter your area of study.';
  if (!preferredLocation.trim()) {
    stepTwoErrors.preferredLocation = 'Enter your preferred training location.';
  }
  if (interests.length === 0) stepTwoErrors.interests = 'Select at least one area of interest.';
  if (!termsAccepted) stepTwoErrors.terms = 'Please accept the Terms and Privacy Policy.';

  const isStepOneValid = Object.keys(stepOneErrors).length === 0;
  const isStepTwoValid = Object.keys(stepTwoErrors).length === 0;

  const markTouched = (field: FieldName) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const errorFor = (field: FieldName, errors: FieldErrors) =>
    touched[field] ? (errors[field] ?? null) : null;

  const handleNext = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched((current) => ({
      ...current,
      fullName: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
    }));
    if (!isStepOneValid) {
      setSubmitError('Please fix the highlighted fields to continue to Step 2.');
      return;
    }
    setSubmitError(null);
    setStep(2);
    window.scrollTo({ top: 0 });
  };

  const handleBack = () => {
    setSubmitError(null);
    setStep(1);
    window.scrollTo({ top: 0 });
  };

  const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched((current) => ({
      ...current,
      institution: true,
      department: true,
      academicLevel: true,
      areaOfStudy: true,
      preferredLocation: true,
      interests: true,
      terms: true,
    }));
    if (loading) return;
    if (!isStepTwoValid) {
      setSubmitError('Please complete the highlighted profile fields to create your account.');
      return;
    }

    setSubmitError(null);
    setLoading(true);
    try {
      await registerStudent({
        fullName: fullName.trim(),
        email: email.trim(),
        phone,
        password,
        institution: institution.trim(),
        department: department.trim(),
        academicLevel,
        areaOfStudy: areaOfStudy.trim(),
        preferredLocation: preferredLocation.trim(),
        interests,
      });
      navigate(`/student/verify-email?email=${encodeURIComponent(email.trim())}`);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    if (busy) return;
    setSubmitError(null);
    setGoogleLoading(true);
    try {
      const profile = await signInWithGoogle();
      if (profile) {
        setFullName(profile.name);
        setEmail(profile.email);
        setStep(2);
        window.scrollTo({ top: 0 });
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Google sign-in failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <StudentAuthLayout {...REGISTER_BRAND} width="wide">
      <StudentPortalBadge />

      <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
        {step === 1 ? 'Create your account' : 'Academic & training profile'}
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
        {step === 1
          ? 'Start with your account details or sign up with Google.'
          : 'Add your academic details so organizations can review your applications.'}
      </p>

      <StepProgress step={step} />

      {step === 1 ? (
        <div className="mt-5 flex flex-col gap-5">
          <GoogleAuthButton onClick={handleGoogle} loading={googleLoading} disabled={loading} />

          <EmailDivider>or sign up with email</EmailDivider>

          <form onSubmit={handleNext} noValidate className="flex flex-col gap-5">
            {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

            <StudentField>
              <AuthInput
                id="student-full-name"
                name="fullName"
                type="text"
                label="Full name"
                placeholder="e.g. Stella Okafor"
                autoComplete="name"
                value={fullName}
                error={errorFor('fullName', stepOneErrors)}
                disabled={busy}
                onChange={(event) => {
                  setFullName(event.target.value);
                  setSubmitError(null);
                }}
                onBlur={() => markTouched('fullName')}
              />
            </StudentField>

            <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
              <StudentField>
                <AuthInput
                  id="student-register-email"
                  name="email"
                  type="email"
                  label="Email address"
                  placeholder="you@university.edu.ng"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  inputMode="email"
                  value={email}
                  error={errorFor('email', stepOneErrors)}
                  disabled={busy}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSubmitError(null);
                  }}
                  onBlur={() => markTouched('email')}
                />
              </StudentField>

              <StudentField>
                <AuthInput
                  id="student-phone"
                  name="phone"
                  type="tel"
                  label="Phone number"
                  placeholder="+234 800 000 0000"
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  error={errorFor('phone', stepOneErrors)}
                  disabled={busy}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    setSubmitError(null);
                  }}
                  onBlur={() => markTouched('phone')}
                />
              </StudentField>
            </div>

            <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
              <StudentField>
                <PasswordInput
                  id="student-register-password"
                  name="password"
                  label="Password"
                  placeholder="Create password"
                  autoComplete="new-password"
                  value={password}
                  error={errorFor('password', stepOneErrors)}
                  disabled={busy}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setSubmitError(null);
                  }}
                  onBlur={() => markTouched('password')}
                />
              </StudentField>

              <StudentField>
                <PasswordInput
                  id="student-confirm-password"
                  name="confirmPassword"
                  label="Confirm password"
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  error={errorFor('confirmPassword', stepOneErrors)}
                  disabled={busy}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    setSubmitError(null);
                  }}
                  onBlur={() => markTouched('confirmPassword')}
                />
              </StudentField>
            </div>

            {!touched.password ? (
              <p className="-mt-2.5 text-[13px] text-ink-secondary">
                Minimum {PASSWORD_MIN_LENGTH} characters.
              </p>
            ) : null}

            <PrimaryButton
              type="submit"
              disabled={!isStepOneValid || busy}
              className="mt-0.5 h-12 text-[15px]"
            >
              Continue
            </PrimaryButton>
          </form>

          <div className="text-center text-[15px] text-ink-secondary">
            Already have an account?{' '}
            <Link
              to="/student/login"
              className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              Sign in
            </Link>
          </div>

          <div className="border-t border-divider pt-5 text-center text-[15px] text-ink-secondary">
            Registering as an organization?{' '}
            <Link
              to="/organization/register"
              className="inline-flex items-center gap-1.5 rounded-sm align-middle font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              Organization Sign Up
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleRegister} noValidate className="mt-5 flex flex-col gap-5">
          {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

          <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
            <StudentField>
              <AuthInput
                id="student-institution"
                name="institution"
                type="text"
                label="Institution"
                placeholder="e.g. University of Benin"
                autoComplete="organization"
                value={institution}
                error={errorFor('institution', stepTwoErrors)}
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
                id="student-department"
                name="department"
                type="text"
                label="Department"
                placeholder="e.g. Computer Science"
                value={department}
                error={errorFor('department', stepTwoErrors)}
                disabled={loading}
                onChange={(event) => {
                  setDepartment(event.target.value);
                  setSubmitError(null);
                }}
                onBlur={() => markTouched('department')}
              />
            </StudentField>
          </div>

          <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
            <StudentField>
              <SelectField
                id="student-academic-level"
                name="academicLevel"
                label="Academic level"
                placeholder="Select level"
                options={ACADEMIC_LEVELS}
                value={academicLevel}
                error={errorFor('academicLevel', stepTwoErrors)}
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
                id="student-area-of-study"
                name="areaOfStudy"
                type="text"
                label="Area of study"
                placeholder="e.g. Software Engineering"
                value={areaOfStudy}
                error={errorFor('areaOfStudy', stepTwoErrors)}
                disabled={loading}
                onChange={(event) => {
                  setAreaOfStudy(event.target.value);
                  setSubmitError(null);
                }}
                onBlur={() => markTouched('areaOfStudy')}
              />
            </StudentField>
          </div>

          <StudentField>
            <AuthInput
              id="student-preferred-location"
              name="preferredLocation"
              type="text"
              label="Preferred training location"
              placeholder="e.g. Benin City, Edo State"
              value={preferredLocation}
              error={errorFor('preferredLocation', stepTwoErrors)}
              disabled={loading}
              onChange={(event) => {
                setPreferredLocation(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('preferredLocation')}
            />
          </StudentField>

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
              error={touched.interests && !isStepTwoValid && interests.length === 0}
              onChange={(next) => {
                setInterests(next);
                markTouched('interests');
                setSubmitError(null);
              }}
            />
            {errorFor('interests', stepTwoErrors) ? (
              <p role="alert" className="mt-2 text-[13px] text-status-error">
                {errorFor('interests', stepTwoErrors)}
              </p>
            ) : null}
          </div>

          <div>
            <div className="flex items-start gap-3">
              <input
                id="student-terms"
                name="terms"
                type="checkbox"
                checked={termsAccepted}
                disabled={loading}
                onChange={(event) => {
                  setTermsAccepted(event.target.checked);
                  markTouched('terms');
                  setSubmitError(null);
                }}
                aria-invalid={errorFor('terms', stepTwoErrors) ? true : undefined}
                aria-describedby={errorFor('terms', stepTwoErrors) ? 'student-terms-error' : undefined}
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-inputborder accent-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed"
              />
              <p className="text-[15px] leading-relaxed text-ink">
                <label htmlFor="student-terms" className="cursor-pointer">
                  I agree to the
                </label>{' '}
                <span className="font-semibold text-oxford">Terms of Service</span> and{' '}
                <span className="font-semibold text-oxford">Privacy Policy</span>.
              </p>
            </div>
            {errorFor('terms', stepTwoErrors) ? (
              <p id="student-terms-error" role="alert" className="mt-2 text-[13px] text-status-error">
                {errorFor('terms', stepTwoErrors)}
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleBack}
              disabled={loading}
              className="inline-flex h-12 w-[38%] shrink-0 items-center justify-center gap-2 rounded-lg border border-oxford bg-white px-4 text-[15px] font-semibold text-oxford transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-slate-200 disabled:text-ink-muted sm:w-[130px]"
            >
              <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.75} />
              Back
            </button>
            <PrimaryButton
              type="submit"
              loading={loading}
              loadingLabel="Creating account..."
              disabled={!isStepTwoValid || loading}
              withArrow={false}
              className="h-12 flex-1 text-[15px]"
            >
              Create Account
            </PrimaryButton>
          </div>

          <div className="text-center text-[15px] text-ink-secondary">
            Already have an account?{' '}
            <Link
              to="/student/login"
              className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              Sign in
            </Link>
          </div>

          <div className="border-t border-divider pt-5 text-center text-[15px] text-ink-secondary">
            Registering as an organization?{' '}
            <Link
              to="/organization/register"
              className="inline-flex items-center gap-1.5 rounded-sm align-middle font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              Organization Sign Up
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} />
            </Link>
          </div>
        </form>
      )}
    </StudentAuthLayout>
  );
}
