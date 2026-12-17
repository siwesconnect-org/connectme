import { useState } from 'react';
import type { FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { OrganizationAuthLayout } from '../../components/auth/OrganizationAuthLayout';
import { OrganizationPortalBadge } from '../../components/auth/OrganizationPortalBadge';
import { AuthInput } from '../../components/auth/AuthInput';
import { PasswordInput } from '../../components/auth/PasswordInput';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { Link } from '../../components/Link';
import { ORGANIZATION_BRAND } from '../../components/auth/organizationBrand';
import { navigate } from '../../router';
import { signInOrganization } from '../../services/authMock';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = 'email' | 'password';
type FieldErrors = Partial<Record<FieldName, string>>;

export function OrganizationLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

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
    if (!isValid || loading) return;

    setSubmitError(null);
    setLoading(true);
    try {
      await signInOrganization(email.trim(), password);
      navigate('/organization/profile');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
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
          error={touched.email ? (errors.email ?? null) : null}
          disabled={loading}
          onChange={(event) => {
            setEmail(event.target.value);
            setSubmitError(null);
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
          disabled={loading}
          labelAside={
            <Link
              to="/organization/forgot-password"
              className="rounded-sm text-[13px] font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              Forgot password?
            </Link>
          }
          onChange={(event) => {
            setPassword(event.target.value);
            setSubmitError(null);
          }}
          onBlur={() => markTouched('password')}
        />

        <PrimaryButton
          type="submit"
          loading={loading}
          loadingLabel="Signing in…"
          disabled={!isValid || loading}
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
