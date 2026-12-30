import { useState } from 'react';
import type { FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { OrganizationAuthLayout } from '../../components/auth/OrganizationAuthLayout';
import { OrganizationPortalBadge } from '../../components/auth/OrganizationPortalBadge';
import { AuthInput } from '../../components/auth/AuthInput';
import { PasswordInput } from '../../components/auth/PasswordInput';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { GoogleAuthButton } from '../../components/auth/GoogleAuthButton';
import { Link } from '../../components/Link';
import { ORGANIZATION_BRAND } from '../../components/auth/organizationBrand';
import { navigate } from '../../router';
import {
  AuthRequestError,
  sendOrganizationVerificationOtp,
  signInOrganization,
} from '../../services/authApi';
import { readGoogleError, readGoogleErrorCode, startGoogleAuth } from '../../services/googleAuth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = 'email' | 'password';
type FieldErrors = Partial<Record<FieldName, string>>;

export function OrganizationLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(() => readGoogleError());
  const [submitErrorCode, setSubmitErrorCode] = useState<string | null>(() => readGoogleErrorCode());

  const busy = loading || googleLoading;

  const errors: FieldErrors = {};
  if (!email.trim()) errors.email = 'Enter your organization email address.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid organization email address.';
  if (!password) errors.password = 'Enter your password.';

  const isValid = Object.keys(errors).length === 0;

  const markTouched = (field: FieldName) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ email: true, password: true });
    if (!isValid || busy) return;

    setSubmitError(null);
    setSubmitErrorCode(null);
    setLoading(true);
    const trimmedEmail = email.trim();
    try {
      const result = await signInOrganization(trimmedEmail, password);
      navigate(result.profileCompleted ? '/organization/dashboard' : '/organization/complete-profile');
    } catch (error) {
      if (error instanceof AuthRequestError && error.code === 'EMAIL_NOT_CONFIRMED') {
        try {
          await sendOrganizationVerificationOtp(trimmedEmail);
        } catch {
          // A code may already be active (cooldown). The user can resend on the next screen.
        }
        navigate(`/organization/verify-email?email=${encodeURIComponent(trimmedEmail)}`);
        return;
      }
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
      setSubmitErrorCode(error instanceof AuthRequestError ? error.code : null);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
    if (busy) return;
    setSubmitError(null);
    setSubmitErrorCode(null);
    setGoogleLoading(true);
    startGoogleAuth('organization', 'login');
  };

  return (
    <OrganizationAuthLayout
      {...ORGANIZATION_BRAND}
      backTo="/organization/register"
      backLabel="Back to Organization Registration"
    >
      <OrganizationPortalBadge />

      <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
        Sign in to your organization account
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
        Welcome back! Enter your details to continue.
      </p>

      <div className="mt-7 flex flex-col gap-5">
        <GoogleAuthButton onClick={handleGoogle} loading={googleLoading} disabled={loading} />
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px flex-1 bg-divider" />
          <span className="text-[13px] text-ink-secondary">or continue with email</span>
          <span aria-hidden="true" className="h-px flex-1 bg-divider" />
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-5">
        {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}
        {submitError && submitErrorCode === 'ACCOUNT_NOT_FOUND' ? (
          <p className="text-[14px] text-ink-secondary">
            New to SIWES Connect?{' '}
            <a
              href="/organization/register"
              onClick={(event) => {
                event.preventDefault();
                navigate('/organization/register');
              }}
              className="inline-block font-semibold text-oxford underline-offset-2 hover:underline"
            >
              Create an account on the registration page
            </a>
            .
          </p>
        ) : null}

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
          error={touched.email ? (errors.email ?? null) : null}
          disabled={busy}
          onChange={(event) => {
            setEmail(event.target.value);
            setSubmitError(null);
            setSubmitErrorCode(null);
          }}
          onBlur={() => markTouched('email')}
        />

        <PasswordInput
          id="organization-password"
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
            setSubmitErrorCode(null);
          }}
          onBlur={() => markTouched('password')}
        />

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <input
              id="organization-remember-me"
              name="rememberMe"
              type="checkbox"
              checked={rememberMe}
              disabled={loading}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="h-4 w-4 shrink-0 cursor-pointer rounded border-inputborder accent-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed"
            />
            <label
              htmlFor="organization-remember-me"
              className="cursor-pointer text-[13px] font-medium text-ink"
            >
              Remember me
            </label>
          </div>
          <Link
            to="/organization/forgot-password"
            className="rounded-sm text-[13px] font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
          >
            Forgot password?
          </Link>
        </div>

        <PrimaryButton
          type="submit"
          loading={loading}
          loadingLabel="Signing in…"
          disabled={!isValid || busy}
          withArrow={false}
        >
          Sign In
        </PrimaryButton>
      </form>

      <div className="mt-6 border-t border-divider pt-5 text-center text-sm text-ink-secondary">
        Don&apos;t have an account?{' '}
        <Link
          to="/organization/register"
          className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
        >
          Register
        </Link>
      </div>
    </OrganizationAuthLayout>
  );
}
