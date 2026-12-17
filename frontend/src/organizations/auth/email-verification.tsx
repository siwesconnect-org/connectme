import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  BriefcaseBusiness,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { OrganizationAuthLayout } from '../../components/auth/OrganizationAuthLayout';
import { OrganizationPortalBadge } from '../../components/auth/OrganizationPortalBadge';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { AuthInput } from '../../components/auth/AuthInput';
import { OtpInput } from '../../components/auth/OtpInput';
import type { OtpInputHandle } from '../../components/auth/OtpInput';
import { ResendAction } from '../../components/auth/ResendAction';
import { Link } from '../../components/Link';
import { navigate } from '../../router';
import {
  AuthRequestError,
  SUPPORT_EMAIL,
  resendVerificationCode,
  verifyOrganizationEmail,
} from '../../services/authMock';

const OTP_LENGTH = 6;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Reads an optional organization email from the URL. The field stays empty otherwise. */
function getInitialEmail(): string {
  const param = new URLSearchParams(window.location.search).get('email');
  if (param && EMAIL_PATTERN.test(param.trim())) return param.trim();
  return '';
}

export function OrganizationVerifyEmail() {
  const [email, setEmail] = useState(getInitialEmail);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [verified, setVerified] = useState(false);
  const [resendStatus, setResendStatus] = useState<{ variant: 'success' | 'error'; text: string } | null>(null);
  const otpRef = useRef<OtpInputHandle>(null);

  const handleCodeChange = (next: string) => {
    if (loading) return;
    setCode(next);
    if (codeError) setCodeError(null);
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading || verified) return;

    setSubmitError(null);
    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setEmailError('Enter a valid organization email address.');
      return;
    }
    if (code.length < OTP_LENGTH) {
      setCodeError('Enter all six digits of the verification code.');
      otpRef.current?.focusFirst();
      return;
    }

    setCodeError(null);
    setLoading(true);
    try {
      await verifyOrganizationEmail(code);
      setResendStatus(null);
      setVerified(true);
    } catch (err) {
      if (err instanceof AuthRequestError && err.code === 'INVALID_CODE') {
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

  const brandProps = {
    headline: 'Build trust. Connect with talent.',
    description:
      'Verify your organization account and unlock your SIWES Connect experience. Connect with prospective student talent and manage your placement opportunities.',
    features: [
      {
        icon: ShieldCheck,
        title: 'Verified Organization',
        description: 'Establish trust through verified organization details.',
      },
      {
        icon: Users,
        title: 'Discover Student Talent',
        description: 'Connect with students seeking valuable SIWES placement opportunities.',
      },
      {
        icon: BriefcaseBusiness,
        title: 'Manage Applications',
        description: "Review applications and manage your organization's placement opportunities.",
      },
    ],
  };

  if (verified) {
    return (
      <OrganizationAuthLayout
        {...brandProps}
        backTo="/organization/register"
        backLabel="Back to Organization Registration"
      >
        <OrganizationPortalBadge />

        <div
          aria-hidden="true"
          className="mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald/10 text-emerald-deep"
        >
          <CheckCircle2 size={28} strokeWidth={1.5} />
        </div>

        <h1 className="mt-5 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
          Organization email verified!
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
          Your organization email has been verified. Continue to set up your organization profile to
          start using the Organization Portal.
        </p>

        <PrimaryButton
          className="mt-6"
          onClick={() => navigate('/organization/profile')}
        >
          Continue to Organization Profile
        </PrimaryButton>

        <div className="mt-6 border-t border-divider pt-5 text-center text-sm text-ink-secondary">
          Need a different account?{' '}
          <Link
            to="/organization/sign-in"
            className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
          >
            Organization sign in
          </Link>
        </div>
      </OrganizationAuthLayout>
    );
  }

  return (
    <OrganizationAuthLayout
      {...brandProps}
      backTo="/organization/register"
      backLabel="Back to Organization Registration"
    >
      <OrganizationPortalBadge />

      <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
        Verify your organization email
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
        Enter your organization email and the six-digit verification code we sent to it.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-5">
        {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

        <AuthInput
          id="organization-email"
          name="email"
          type="email"
          label="Organization email"
          placeholder="name@company.com"
          icon={Mail}
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          inputMode="email"
          value={email}
          error={emailError}
          disabled={loading}
          onChange={(event) => {
            setEmail(event.target.value);
            if (emailError) setEmailError(null);
            if (submitError) setSubmitError(null);
            if (resendStatus) setResendStatus(null);
          }}
        />

        <OtpInput
          ref={otpRef}
          value={code}
          onChange={handleCodeChange}
          disabled={loading}
          error={codeError}
          length={OTP_LENGTH}
          label="Six-digit organization email verification code"
        />

        <PrimaryButton
          type="submit"
          loading={loading}
          loadingLabel="Verifying…"
          disabled={code.length < OTP_LENGTH || loading}
        >
          Verify Email
        </PrimaryButton>
      </form>

      <div className="mt-5 flex flex-col gap-3">
        {resendStatus ? (
          <AuthAlert variant={resendStatus.variant}>{resendStatus.text}</AuthAlert>
        ) : null}
        <ResendAction
          onResend={async () => {
            const trimmedEmail = email.trim();
            if (!EMAIL_PATTERN.test(trimmedEmail)) {
              setEmailError('Enter a valid organization email address to resend the code.');
              throw new Error('Enter a valid organization email address first.');
            }
            await resendVerificationCode(trimmedEmail);
          }}
          onSuccess={() =>
            setResendStatus({
              variant: 'success',
              text: 'A new verification code has been sent. Check your inbox again.',
            })
          }
          onError={(message) => setResendStatus({ variant: 'error', text: message })}
        />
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
    </OrganizationAuthLayout>
  );
}
