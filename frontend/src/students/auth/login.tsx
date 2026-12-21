import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ClipboardList, Compass, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AuthInput } from '../../components/auth/AuthInput';
import { PasswordInput } from '../../components/auth/PasswordInput';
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

async function signInStudent(_email: string, _password: string): Promise<void> {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 800));
}

/* -------------------------------------------------------------------------- */
/* Login page                                                                 */
/* -------------------------------------------------------------------------- */

const LOGIN_BRAND = {
  headline: 'Take the next step toward your SIWES placement.',
  description:
    'Discover reviewed training organizations, submit applications online, and stay updated at every stage of your placement journey.',
  features: [
    {
      icon: ShieldCheck,
      title: 'Reviewed organizations',
      description: 'Browse companies verified on SIWES Connect before appearing in the directory.',
    },
    {
      icon: Compass,
      title: 'Filter by course & location',
      description: 'Find open placements matching your academic discipline, city, and interests.',
    },
    {
      icon: ClipboardList,
      title: 'Track every application',
      description: 'Follow your status from Submitted and Shortlisted to Placement Confirmed.',
    },
  ],
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = 'email' | 'password';
type FieldErrors = Partial<Record<FieldName, string>>;

export function StudentLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const busy = loading || googleLoading;

  const errors: FieldErrors = {};
  if (!email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Please enter a valid email address.';
  if (!password) errors.password = 'Please enter your password.';

  const isValid = Object.keys(errors).length === 0;

  const markTouched = (field: FieldName) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ email: true, password: true });
    if (busy) return;

    if (!isValid) {
      setSubmitError('Please check the highlighted fields and try again.');
      return;
    }

    setSubmitError(null);
    setLoading(true);
    try {
      await signInStudent(email.trim(), password);
      navigate('/');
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
      if (profile) navigate('/');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Google sign-in failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <StudentAuthLayout {...LOGIN_BRAND}>
      <StudentPortalBadge />

      <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
        Sign in to your account
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
        Welcome back! Enter your details to continue.
      </p>

      <div className="mt-7 flex flex-col gap-5">
        <GoogleAuthButton onClick={handleGoogle} loading={googleLoading} disabled={loading} />

        <EmailDivider>or continue with email</EmailDivider>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

          <StudentField>
            <AuthInput
              id="student-email"
              name="email"
              type="email"
              label="Email address"
              placeholder="you@university.edu.ng"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              inputMode="email"
              value={email}
              error={touched.email ? (errors.email ?? null) : null}
              disabled={busy}
              onChange={(event) => {
                setEmail(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('email')}
            />
          </StudentField>

          <StudentField>
            <PasswordInput
              id="student-password"
              name="password"
              label="Password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              error={touched.password ? (errors.password ?? null) : null}
              disabled={busy}
              onChange={(event) => {
                setPassword(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('password')}
            />
          </StudentField>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <input
                id="student-remember-me"
                name="rememberMe"
                type="checkbox"
                checked={rememberMe}
                disabled={busy}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-5 w-5 shrink-0 cursor-pointer rounded border-inputborder accent-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed"
              />
              <label htmlFor="student-remember-me" className="cursor-pointer text-[15px] text-ink">
                Remember me
              </label>
            </div>
            <Link
              to="/student/forgot-password"
              className="rounded-sm text-[15px] font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              Forgot password?
            </Link>
          </div>

          <PrimaryButton
            type="submit"
            loading={loading}
            loadingLabel="Signing in..."
            disabled={!isValid || busy}
            withArrow={false}
            className="mt-0.5 h-12 text-[15px]"
          >
            Sign In
          </PrimaryButton>
        </form>
      </div>

      <div className="mt-6 text-center text-[15px] text-ink-secondary">
        Don&apos;t have an account?{' '}
        <Link
          to="/student/register"
          className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
        >
          Sign up
        </Link>
      </div>

      <div className="mt-5 border-t border-divider pt-5 text-center text-[15px] text-ink-secondary">
        Signing in as an organization?{' '}
        <Link
          to="/organization/sign-in"
          className="inline-flex items-center gap-1.5 rounded-sm align-middle font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
        >
          Organization Sign In
          <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} />
        </Link>
      </div>
    </StudentAuthLayout>
  );
}
