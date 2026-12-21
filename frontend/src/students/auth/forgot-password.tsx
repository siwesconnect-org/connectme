import { useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  KeyRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AuthInput } from '../../components/auth/AuthInput';
import { PasswordInput } from '../../components/auth/PasswordInput';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { BackNavigation } from '../../components/auth/BackNavigation';
import { OtpInput } from '../../components/auth/OtpInput';
import type { OtpInputHandle } from '../../components/auth/OtpInput';
import { ResendAction } from '../../components/auth/ResendAction';
import { Link } from '../../components/Link';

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

function StudentField({ children }: { children: ReactNode }) {
  return (
    <div className="[&_label]:text-[15px] [&_label]:font-normal [&_label]:text-oxford [&_input]:h-[46px] [&_p[role=alert]]:mt-2 [&_p[role=alert]]:text-[13px] [&_p[role=alert]>svg]:hidden">
      {children}
    </div>
  );
}

function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-1.5 rounded-sm align-middle font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
    >
      {children}
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Mock password-reset requests (email OTP PIN flow)                          */
/* -------------------------------------------------------------------------- */

const REQUEST_DELAY_MS = 800;
const OTP_LENGTH = 6;
const CODE_PATTERN = /^\d{6}$/;
const PASSWORD_MIN_LENGTH = 8;
const SUPPORT_EMAIL = 'siwesconnect@gmail.com';

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

class StudentAuthRequestError extends Error {
  code: 'INVALID_CODE';

  constructor(code: 'INVALID_CODE', message: string) {
    super(message);
    this.name = 'StudentAuthRequestError';
    this.code = code;
  }
}

/** Sends a six-digit reset PIN to the student's email address. */
async function requestPasswordResetOtp(_email: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
}

/** Sends a new six-digit reset PIN to the student's email address. */
async function resendPasswordResetOtp(_email: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
}

/** Checks the six-digit reset PIN. */
async function verifyPasswordResetOtp(code: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
  if (!CODE_PATTERN.test(code)) {
    throw new StudentAuthRequestError('INVALID_CODE', 'That code does not match. Check the code and try again.');
  }
}

/** Saves the new student password after the PIN is verified. */
async function resetStudentPassword(_email: string, _password: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
}

/* -------------------------------------------------------------------------- */
/* Student forgot-password page (email -> OTP PIN -> new password)            */
/* -------------------------------------------------------------------------- */

const FORGOT_BRAND = {
  headline: 'Get back to your placement journey.',
  description:
    'Forgot your password? Recover access to your student account and continue exploring SIWES placement opportunities.',
  features: [
    {
      icon: Briefcase,
      title: 'Explore opportunities',
      description: 'Get back to browsing reviewed SIWES vacancies from verified organizations.',
    },
    {
      icon: Bell,
      title: 'Stay updated',
      description: 'Continue receiving clear updates on your placement applications.',
    },
    {
      icon: ClipboardList,
      title: 'Track your applications',
      description: 'Follow every application from Submitted and Shortlisted to Placement Confirmed.',
    },
  ],
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return 'Enter your registered email address.';
  if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address, such as you@university.edu.ng.';
  return null;
}

type ResetStep = 'email' | 'otp' | 'reset' | 'done';

export function StudentForgotPassword() {
  const [step, setStep] = useState<ResetStep>('email');

  // Step 1 — email address
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  // Step 2 — OTP PIN sent to email
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [resendStatus, setResendStatus] = useState<{ variant: 'success' | 'error'; text: string } | null>(null);
  const otpRef = useRef<OtpInputHandle>(null);

  // Step 3 — new password
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [resetting, setResetting] = useState(false);

  const [submitError, setSubmitError] = useState<string | null>(null);

  const passwordError = !password
    ? 'Enter a new password.'
    : password.length < PASSWORD_MIN_LENGTH
      ? `Use at least ${PASSWORD_MIN_LENGTH} characters.`
      : null;
  const confirmError = !confirmPassword
    ? 'Confirm your new password.'
    : confirmPassword !== password
      ? 'Passwords do not match.'
      : null;

  const handleSendOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    setSubmitError(null);
    const validationError = validateEmail(email);
    if (validationError) {
      setEmailError(validationError);
      return;
    }

    const trimmed = email.trim();
    setEmailError(null);
    setSending(true);
    try {
      await requestPasswordResetOtp(trimmed);
      setEmail(trimmed);
      setCode('');
      setCodeError(null);
      setResendStatus(null);
      setStep('otp');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const handleVerifyOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (verifying) return;

    setSubmitError(null);
    if (code.length < OTP_LENGTH) {
      setCodeError('Enter all six digits of the verification code.');
      otpRef.current?.focusFirst();
      return;
    }

    setCodeError(null);
    setVerifying(true);
    try {
      await verifyPasswordResetOtp(code);
      setResendStatus(null);
      setStep('reset');
    } catch (error) {
      if (error instanceof StudentAuthRequestError && error.code === 'INVALID_CODE') {
        setCodeError(error.message);
        setCode('');
        otpRef.current?.focusFirst();
      } else {
        setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
      }
    } finally {
      setVerifying(false);
    }
  };

  const handleResetPassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (resetting) return;
    setPasswordTouched(true);
    setConfirmTouched(true);
    if (passwordError || confirmError) {
      setSubmitError('Please fix the highlighted fields to reset your password.');
      return;
    }

    setSubmitError(null);
    setResetting(true);
    try {
      await resetStudentPassword(email, password);
      setStep('done');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setResetting(false);
    }
  };

  const startOver = () => {
    setSubmitError(null);
    setEmailError(null);
    setCode('');
    setCodeError(null);
    setPassword('');
    setConfirmPassword('');
    setPasswordTouched(false);
    setConfirmTouched(false);
    setResendStatus(null);
    setStep('email');
  };

  return (
    <StudentAuthLayout {...FORGOT_BRAND}>
      <StudentPortalBadge />

      {step === 'email' ? (
        <>
          <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
            Forgot your password?
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
            Enter the email address associated with your student account. We&apos;ll send a six-digit
            PIN to your email so you can reset your password.
          </p>

          <form onSubmit={handleSendOtp} noValidate className="mt-7 flex flex-col gap-5">
            {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

            <StudentField>
              <AuthInput
                id="student-forgot-email"
                name="email"
                type="email"
                label="Email address"
                placeholder="you@university.edu.ng"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                inputMode="email"
                value={email}
                error={emailError}
                disabled={sending}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (emailError) setEmailError(null);
                  if (submitError) setSubmitError(null);
                }}
              />
            </StudentField>

            <PrimaryButton
              type="submit"
              loading={sending}
              loadingLabel="Sending PIN..."
              disabled={sending}
              withArrow={false}
              className="h-12 text-[15px]"
            >
              Send Reset PIN
            </PrimaryButton>
          </form>

          <div className="mt-6 border-t border-divider pt-5 text-center text-[15px] text-ink-secondary">
            Remember your password?{' '}
            <TextLink to="/student/login">
              Sign in
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} />
            </TextLink>
          </div>

          <p className="mt-8 text-center text-xs text-ink-muted">
            Need help? Contact{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="rounded-sm font-medium text-ink-secondary underline-offset-2 hover:text-oxford hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
        </>
      ) : null}

      {step === 'otp' ? (
        <>
          <div
            aria-hidden="true"
            className="mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald/10 text-emerald-deep"
          >
            <KeyRound size={26} strokeWidth={1.5} />
          </div>

          <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
            Enter your reset PIN
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
            We sent a six-digit PIN to{' '}
            <span className="font-semibold text-oxford">{email}</span>. Enter it below to continue
            resetting your password.
          </p>

          <form onSubmit={handleVerifyOtp} noValidate className="mt-7 flex flex-col gap-5">
            {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

            <div>
              <p className="mb-2 text-[15px] text-oxford">Six-digit PIN</p>
              <OtpInput
                ref={otpRef}
                value={code}
                onChange={(next) => {
                  if (verifying) return;
                  setCode(next);
                  if (codeError) setCodeError(null);
                  if (submitError) setSubmitError(null);
                }}
                disabled={verifying}
                error={codeError}
                length={OTP_LENGTH}
                label="Six-digit password reset PIN"
              />
            </div>

            <PrimaryButton
              type="submit"
              loading={verifying}
              loadingLabel="Verifying..."
              disabled={code.length < OTP_LENGTH || verifying}
              withArrow={false}
              className="h-12 text-[15px]"
            >
              Verify PIN
            </PrimaryButton>
          </form>

          <div className="mt-5 flex flex-col gap-3">
            {resendStatus ? <AuthAlert variant={resendStatus.variant}>{resendStatus.text}</AuthAlert> : null}
            <ResendAction
              prompt="Didn't receive the PIN?"
              idleLabel="Resend PIN"
              sendingLabel="Sending..."
              onResend={() => resendPasswordResetOtp(email)}
              onSuccess={() =>
                setResendStatus({
                  variant: 'success',
                  text: 'A new PIN has been sent. Check your inbox again.',
                })
              }
              onError={(message) => setResendStatus({ variant: 'error', text: message })}
            />
          </div>

          <div className="mt-6 border-t border-divider pt-5 text-center text-[15px] text-ink-secondary">
            Wrong email address?{' '}
            <button
              type="button"
              onClick={startOver}
              className="inline-flex items-center gap-1.5 rounded-sm align-middle font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.75} />
              Use a different email
            </button>
          </div>
        </>
      ) : null}

      {step === 'reset' ? (
        <>
          <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
            Create a new password
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
            Your PIN is verified. Choose a new password for your student account.
          </p>

          <form onSubmit={handleResetPassword} noValidate className="mt-7 flex flex-col gap-5">
            {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

            <StudentField>
              <PasswordInput
                id="student-new-password"
                name="password"
                label="New password"
                placeholder="Create password"
                autoComplete="new-password"
                value={password}
                error={passwordTouched ? passwordError : null}
                disabled={resetting}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setSubmitError(null);
                }}
                onBlur={() => setPasswordTouched(true)}
              />
            </StudentField>

            <StudentField>
              <PasswordInput
                id="student-confirm-new-password"
                name="confirmPassword"
                label="Confirm password"
                placeholder="Re-enter password"
                autoComplete="new-password"
                value={confirmPassword}
                error={confirmTouched ? confirmError : null}
                disabled={resetting}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setSubmitError(null);
                }}
                onBlur={() => setConfirmTouched(true)}
              />
            </StudentField>

            {!passwordTouched ? (
              <p className="-mt-2.5 text-[13px] text-ink-secondary">
                Minimum {PASSWORD_MIN_LENGTH} characters.
              </p>
            ) : null}

            <PrimaryButton
              type="submit"
              loading={resetting}
              loadingLabel="Resetting password..."
              disabled={resetting}
              withArrow={false}
              className="h-12 text-[15px]"
            >
              Reset Password
            </PrimaryButton>
          </form>

          <div className="mt-6 border-t border-divider pt-5 text-center text-[15px] text-ink-secondary">
            Remember your password?{' '}
            <TextLink to="/student/login">
              Sign in
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} />
            </TextLink>
          </div>
        </>
      ) : null}

      {step === 'done' ? (
        <>
          <div
            aria-hidden="true"
            className="mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald/10 text-emerald-deep"
          >
            <CheckCircle2 size={28} strokeWidth={1.5} />
          </div>

          <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
            Password reset successful
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
            Your student account password has been updated. Sign in with your new password to continue.
          </p>

          <Link
            to="/student/login"
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-oxford px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#00295a] active:bg-[#001a38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
          >
            Sign in
            <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} />
          </Link>

          <p className="mt-8 text-center text-xs text-ink-muted">
            Need help? Contact{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="rounded-sm font-medium text-ink-secondary underline-offset-2 hover:text-oxford hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
        </>
      ) : null}
    </StudentAuthLayout>
  );
}
