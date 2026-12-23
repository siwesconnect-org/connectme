import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  KeyRound,
  Mail,
  Users,
} from 'lucide-react';
import { OrganizationAuthLayout } from '../../components/auth/OrganizationAuthLayout';
import { OrganizationPortalBadge } from '../../components/auth/OrganizationPortalBadge';
import { AuthInput } from '../../components/auth/AuthInput';
import { PasswordInput } from '../../components/auth/PasswordInput';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { OtpInput } from '../../components/auth/OtpInput';
import type { OtpInputHandle } from '../../components/auth/OtpInput';
import { ResendAction } from '../../components/auth/ResendAction';
import { Link } from '../../components/Link';
import {
  AuthRequestError,
  SUPPORT_EMAIL,
  resendOrganizationPasswordResetOtp,
  resetOrganizationPassword,
  sendOrganizationPasswordResetOtp,
  verifyOrganizationPasswordResetOtp,
} from '../../services/authApi';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OTP_LENGTH = 6;
const PASSWORD_MIN_LENGTH = 8;

function validateEmail(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "Enter your organization's registered email address.";
  if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address, such as name@company.com.';
  return null;
}

type ResetStep = 'email' | 'otp' | 'reset' | 'done';

export function OrganizationForgotPassword() {
  const [step, setStep] = useState<ResetStep>('email');

  // Step 1 — email address
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  // Step 2 — OTP code sent to email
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
      await sendOrganizationPasswordResetOtp(trimmed);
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
      await verifyOrganizationPasswordResetOtp(email.trim(), code);
      setResendStatus(null);
      setStep('reset');
    } catch (error) {
      if (
        error instanceof AuthRequestError &&
        (error.code === 'INVALID_CODE' || error.code === 'CODE_EXPIRED')
      ) {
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
      await resetOrganizationPassword(email.trim(), code, password);
      setStep('done');
    } catch (error) {
      if (
        error instanceof AuthRequestError &&
        (error.code === 'INVALID_CODE' || error.code === 'CODE_EXPIRED')
      ) {
        setCode('');
        setCodeError(error.message);
        setStep('otp');
      } else {
        setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
      }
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

  const brandProps = {
    headline: 'Your organization stays connected.',
    description:
      'Forgot your password? Recover access to your organization account and continue managing your SIWES placement opportunities.',
    features: [
      {
        icon: BriefcaseBusiness,
        title: 'Manage Your Opportunities',
        description: "Get back to managing your organization's SIWES vacancies and placement opportunities.",
      },
      {
        icon: Users,
        title: 'Stay Connected',
        description: 'Continue communicating with students and tracking placement applications.',
      },
      {
        icon: Building2,
        title: 'Maintain Your Organization Profile',
        description: 'Keep your organization information and placement activities up to date.',
      },
    ],
  };

  if (step === 'done') {
    return (
      <OrganizationAuthLayout
        {...brandProps}
        backTo="/organization/sign-in"
        backLabel="Back to Organization Sign In"
      >
        <OrganizationPortalBadge />

        <div
          aria-hidden="true"
          className="mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald/10 text-emerald-deep"
        >
          <CheckCircle2 size={28} strokeWidth={1.5} />
        </div>

        <h1 className="mt-5 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
          Password reset successful
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
          Your organization account password has been updated. Sign in with your new password to
          continue.
        </p>

        <Link
          to="/organization/sign-in"
          className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-oxford px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#00295a] active:bg-[#001a38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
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
      </OrganizationAuthLayout>
    );
  }

  return (
    <OrganizationAuthLayout
      {...brandProps}
      backTo="/organization/sign-in"
      backLabel="Back to Organization Sign In"
    >
      <OrganizationPortalBadge />

      {step === 'email' ? (
        <>
          <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
            Forgot your password?
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
            Enter the email address associated with your organization account. We&apos;ll send a
            six-digit code to your email so you can reset your password.
          </p>

          <form onSubmit={handleSendOtp} noValidate className="mt-7 flex flex-col gap-5">
            {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

            <AuthInput
              id="organization-forgot-email"
              name="email"
              type="email"
              label="Email address"
              placeholder="name@company.com"
              icon={Mail}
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

            <PrimaryButton
              type="submit"
              loading={sending}
              loadingLabel="Sending code…"
              disabled={sending}
            >
              Send Reset Code
            </PrimaryButton>
          </form>

          <div className="mt-6 border-t border-divider pt-5 text-center text-sm text-ink-secondary">
            Remember your password?{' '}
            <Link
              to="/organization/sign-in"
              className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              Sign in
            </Link>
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

          <h1 className="mt-5 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
            Enter your reset code
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
            If an account exists for{' '}
            <span className="font-semibold text-oxford">{email}</span>, we sent a six-digit code to
            it. Enter the code below to continue resetting your password.
          </p>

          <form onSubmit={handleVerifyOtp} noValidate className="mt-7 flex flex-col gap-5">
            {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

            <div>
              <p className="mb-2 text-[15px] text-oxford">Six-digit code</p>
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
                label="Six-digit password reset code"
              />
            </div>

            <PrimaryButton
              type="submit"
              loading={verifying}
              loadingLabel="Verifying…"
              disabled={code.length < OTP_LENGTH || verifying}
            >
              Verify Code
            </PrimaryButton>
          </form>

          <div className="mt-5 flex flex-col gap-3">
            {resendStatus ? (
              <AuthAlert variant={resendStatus.variant}>{resendStatus.text}</AuthAlert>
            ) : null}
            <ResendAction
              prompt="Didn't receive the code?"
              idleLabel="Resend code"
              sendingLabel="Sending…"
              onResend={() => resendOrganizationPasswordResetOtp(email)}
              onSuccess={() =>
                setResendStatus({
                  variant: 'success',
                  text: 'A new reset code has been sent. Check your inbox again.',
                })
              }
              onError={(message) => setResendStatus({ variant: 'error', text: message })}
            />
          </div>

          <div className="mt-6 border-t border-divider pt-5 text-center text-sm text-ink-secondary">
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
          <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
            Create a new password
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
            Your code is verified. Choose a new password for your organization account.
          </p>

          <form onSubmit={handleResetPassword} noValidate className="mt-7 flex flex-col gap-5">
            {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

            <PasswordInput
              id="organization-new-password"
              name="password"
              label="New password"
              placeholder="Create a password"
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

            <PasswordInput
              id="organization-confirm-new-password"
              name="confirmPassword"
              label="Confirm password"
              placeholder="Re-enter your password"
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

            {!passwordTouched ? (
              <p className="-mt-2.5 text-[13px] text-ink-secondary">
                Minimum {PASSWORD_MIN_LENGTH} characters.
              </p>
            ) : null}

            <PrimaryButton
              type="submit"
              loading={resetting}
              loadingLabel="Resetting password…"
              disabled={resetting}
            >
              Reset Password
            </PrimaryButton>
          </form>

          <div className="mt-6 border-t border-divider pt-5 text-center text-sm text-ink-secondary">
            Remember your password?{' '}
            <Link
              to="/organization/sign-in"
              className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              Sign in
            </Link>
          </div>
        </>
      ) : null}
    </OrganizationAuthLayout>
  );
}
