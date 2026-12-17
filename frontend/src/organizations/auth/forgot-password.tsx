import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  BriefcaseBusiness,
  Building2,
  Mail,
  MailCheck,
  Users,
} from 'lucide-react';
import { OrganizationAuthLayout } from '../../components/auth/OrganizationAuthLayout';
import { OrganizationPortalBadge } from '../../components/auth/OrganizationPortalBadge';
import { AuthInput } from '../../components/auth/AuthInput';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { ResendAction } from '../../components/auth/ResendAction';
import { Link } from '../../components/Link';
import {
  SUPPORT_EMAIL,
  maskEmail,
  requestPasswordReset,
  resendResetRequest,
} from '../../services/authMock';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "Enter your organization's registered email address.";
  if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address, such as name@company.com.';
  return null;
}

export function OrganizationForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [resendStatus, setResendStatus] = useState<{ variant: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

    setSubmitError(null);
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    const trimmed = email.trim();
    setError(null);
    setLoading(true);
    try {
      await requestPasswordReset(trimmed);
      setSubmittedEmail(trimmed);
      setResendStatus(null);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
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

  if (submittedEmail) {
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
          <MailCheck size={26} strokeWidth={1.5} />
        </div>

        <h1 className="mt-5 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
          Check your inbox.
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
          If an account exists for this email address, you will receive instructions to reset your
          organization account password.
        </p>

        <div className="mt-6 flex items-center gap-2.5 rounded-lg border border-divider bg-page px-3.5 py-3 text-[15px] font-medium text-oxford">
          <Mail aria-hidden="true" size={17} strokeWidth={1.5} className="shrink-0 text-ink-secondary" />
          <span className="min-w-0 truncate">{maskEmail(submittedEmail)}</span>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-ink-secondary">
          The reset link expires in 30 minutes. If you do not see the email, check your spam or junk
          folder.
        </p>

        {resendStatus ? (
          <AuthAlert variant={resendStatus.variant} className="mt-4">
            {resendStatus.text}
          </AuthAlert>
        ) : null}

        <ResendAction
          className="mt-5"
          prompt="Didn't receive the email?"
          idleLabel="Resend email"
          sendingLabel="Sending…"
          onResend={() => resendResetRequest(submittedEmail)}
          onSuccess={() =>
            setResendStatus({
              variant: 'success',
              text: 'A new reset link has been sent. Check your inbox again.',
            })
          }
          onError={(message) => setResendStatus({ variant: 'error', text: message })}
        />

        <Link
          to="/organization/sign-in"
          className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-divider bg-white px-5 text-[15px] font-semibold text-oxford transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
        >
          Back to Sign In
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

      <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
        Forgot your password?
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
        Enter the email address associated with your organization account and we&apos;ll send you
        instructions to reset your password.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-5">
        {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

        <AuthInput
          id="organization-email"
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
          error={error}
          disabled={loading}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError(null);
            if (submitError) setSubmitError(null);
          }}
        />

        <PrimaryButton
          type="submit"
          loading={loading}
          loadingLabel="Sending reset link…"
          disabled={loading}
        >
          Send Reset Link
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
    </OrganizationAuthLayout>
  );
}
