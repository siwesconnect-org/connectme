import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Briefcase,
  CheckCircle2,
  KeyRound,
  UserPlus,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AuthInput } from '../../components/auth/AuthInput';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { BackNavigation } from '../../components/auth/BackNavigation';
import { OtpInput } from '../../components/auth/OtpInput';
import type { OtpInputHandle } from '../../components/auth/OtpInput';
import { ResendAction } from '../../components/auth/ResendAction';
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

/* -------------------------------------------------------------------------- */
/* Mock student email-verification requests (email OTP PIN flow)              */
/* -------------------------------------------------------------------------- */

const REQUEST_DELAY_MS = 800;
const OTP_LENGTH = 6;
const CODE_PATTERN = /^\d{6}$/;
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

/** Sends a six-digit verification PIN to the student's email address. */
async function sendVerificationOtp(_email: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
}

/** Sends a new six-digit verification PIN to the student's email address. */
async function resendVerificationCode(_email: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
}

/** Checks the six-digit verification PIN sent to the student's email. */
async function verifyStudentEmail(code: string): Promise<void> {
  await wait(REQUEST_DELAY_MS);
  if (!CODE_PATTERN.test(code)) {
    throw new StudentAuthRequestError('INVALID_CODE', 'That code does not match. Check the code and try again.');
  }
}

/* -------------------------------------------------------------------------- */
/* Student email verification page (email -> OTP PIN -> verified)             */
/* -------------------------------------------------------------------------- */

const VERIFY_BRAND = {
  headline: 'Start your SIWES placement journey today.',
  description:
    'Verify your student email to unlock your SIWES Connect experience. Apply to reviewed organizations and follow every update from one dashboard.',
  features: [
    {
      icon: UserPlus,
      title: 'Verified student account',
      description: 'Confirm your email so organizations know your applications are genuine.',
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

/** Reads an optional student email from the URL. The field stays empty otherwise. */
function getInitialEmail(): string {
  const param = new URLSearchParams(window.location.search).get('email');
  if (param && EMAIL_PATTERN.test(param.trim())) return param.trim();
  return '';
}

type VerifyStep = 'email' | 'otp';

export function StudentVerifyEmail() {
  const initialEmail = getInitialEmail();
  const [step, setStep] = useState<VerifyStep>(initialEmail ? 'otp' : 'email');

  // Step 1 — email address
  const [email, setEmail] = useState(initialEmail);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [sending, setSending] = useState(initialEmail !== '');
  const autoSentRef = useRef(false);

  // Step 2 — OTP PIN sent to the email
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resendStatus, setResendStatus] = useState<{ variant: 'success' | 'error'; text: string } | null>(null);

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [verified, setVerified] = useState(false);
  const otpRef = useRef<OtpInputHandle>(null);

  // After registration we land here with ?email=... so the PIN is sent at once.
  useEffect(() => {
    if (!initialEmail || autoSentRef.current) return;
    autoSentRef.current = true;
    sendVerificationOtp(initialEmail)
      .catch((error: unknown) =>
        setSubmitError(error instanceof Error ? error.message : 'Could not send the verification PIN. Please try again.'),
      )
      .finally(() => setSending(false));
  }, [initialEmail]);

  const handleSendOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    setSubmitError(null);
    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setEmailError(trimmedEmail ? 'Enter a valid email address.' : 'Enter your email address.');
      return;
    }

    setEmailError(null);
    setSending(true);
    try {
      await sendVerificationOtp(trimmedEmail);
      setEmail(trimmedEmail);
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

  const handleVerify = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading || verified) return;

    setSubmitError(null);
    if (code.length < OTP_LENGTH) {
      setCodeError('Enter all six digits of the verification code.');
      otpRef.current?.focusFirst();
      return;
    }

    setCodeError(null);
    setLoading(true);
    try {
      await verifyStudentEmail(code);
      setResendStatus(null);
      setVerified(true);
    } catch (err) {
      if (err instanceof StudentAuthRequestError && err.code === 'INVALID_CODE') {
        setCodeError(err.message);
        setCode('');
        otpRef.current?.focusFirst();
      } else {
        setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const startOver = () => {
    setSubmitError(null);
    setEmailError(null);
    setCode('');
    setCodeError(null);
    setResendStatus(null);
    setStep('email');
  };

  if (verified) {
    return (
      <StudentAuthLayout {...VERIFY_BRAND}>
        <StudentPortalBadge />

        <div
          aria-hidden="true"
          className="mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald/10 text-emerald-deep"
        >
          <CheckCircle2 size={28} strokeWidth={1.5} />
        </div>

        <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
          Student email verified!
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
          Your student email has been verified. Continue to your student dashboard to start exploring
          SIWES placement opportunities.
        </p>

        <PrimaryButton className="mt-6 h-12 text-[15px]" withArrow={false} onClick={() => navigate('/')}>
          Continue
        </PrimaryButton>

        <div className="mt-6 border-t border-divider pt-5 text-center text-[15px] text-ink-secondary">
          Need a different account?{' '}
          <Link
            to="/student/login"
            className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
          >
            Sign in
          </Link>
        </div>
      </StudentAuthLayout>
    );
  }

  return (
    <StudentAuthLayout {...VERIFY_BRAND}>
      <StudentPortalBadge />

      {step === 'email' ? (
        <>
          <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
            Verify your student email
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
            Enter your student email address. We&apos;ll send a six-digit verification PIN to your email.
          </p>

          <form onSubmit={handleSendOtp} noValidate className="mt-7 flex flex-col gap-5">
            {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

            <StudentField>
              <AuthInput
                id="student-verify-email"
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
              Send Verification PIN
            </PrimaryButton>
          </form>

          <div className="mt-6 border-t border-divider pt-5 text-center text-[15px] text-ink-secondary">
            Already verified?{' '}
            <Link
              to="/student/login"
              className="inline-flex items-center gap-1.5 rounded-sm align-middle font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              Sign in
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} />
            </Link>
          </div>
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald/10 text-emerald-deep"
          >
            <KeyRound size={26} strokeWidth={1.5} />
          </div>

          <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
            Enter your verification PIN
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
            {sending ? (
              <>Sending a six-digit PIN to <span className="font-semibold text-oxford">{email}</span>...</>
            ) : (
              <>
                We sent a six-digit PIN to <span className="font-semibold text-oxford">{email}</span>.
                Enter it below to verify your email.
              </>
            )}
          </p>

          <form onSubmit={handleVerify} noValidate className="mt-7 flex flex-col gap-5">
            {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

            <div>
              <p className="mb-2 text-[15px] text-oxford">Six-digit PIN</p>
              <OtpInput
                ref={otpRef}
                value={code}
                onChange={(next) => {
                  if (loading) return;
                  setCode(next);
                  if (codeError) setCodeError(null);
                  if (submitError) setSubmitError(null);
                }}
                disabled={loading || sending}
                error={codeError}
                length={OTP_LENGTH}
                label="Six-digit student email verification PIN"
              />
            </div>

            <PrimaryButton
              type="submit"
              loading={loading}
              loadingLabel="Verifying..."
              disabled={code.length < OTP_LENGTH || loading || sending}
              withArrow={false}
              className="h-12 text-[15px]"
            >
              Verify Email
            </PrimaryButton>
          </form>

          <div className="mt-5 flex flex-col gap-3">
            {resendStatus ? <AuthAlert variant={resendStatus.variant}>{resendStatus.text}</AuthAlert> : null}
            <ResendAction
              prompt="Didn't receive the PIN?"
              idleLabel="Resend PIN"
              sendingLabel="Sending..."
              onResend={() => resendVerificationCode(email)}
              onSuccess={() =>
                setResendStatus({
                  variant: 'success',
                  text: 'A new verification PIN has been sent. Check your inbox again.',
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
      )}

      <p className="mt-8 text-center text-xs text-ink-muted">
        Need help? Contact{' '}
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="rounded-sm font-medium text-ink-secondary underline-offset-2 hover:text-oxford hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
        >
          {SUPPORT_EMAIL}
        </a>
      </p>
    </StudentAuthLayout>
  );
}
