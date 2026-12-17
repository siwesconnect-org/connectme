import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, Building2, Mail, MapPin, Phone } from 'lucide-react';
import { OrganizationAuthLayout } from '../../components/auth/OrganizationAuthLayout';
import { OrganizationPortalBadge } from '../../components/auth/OrganizationPortalBadge';
import { AuthInput } from '../../components/auth/AuthInput';
import { PasswordInput } from '../../components/auth/PasswordInput';
import { SelectField } from '../../components/auth/SelectField';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { Link } from '../../components/Link';
import { ORGANIZATION_BRAND } from '../../components/auth/organizationBrand';
import { navigate } from '../../router';
import { NIGERIA_STATES, getCitiesForState } from '../../data/nigeriaLocations';
import { registerOrganization } from '../../services/authMock';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^0\d{10}$/;
const PASSWORD_MIN_LENGTH = 8;

type Step = 1 | 2;
type FieldName =
  | 'name'
  | 'email'
  | 'phone'
  | 'state'
  | 'city'
  | 'address'
  | 'password'
  | 'confirm'
  | 'terms';
type FieldErrors = Partial<Record<FieldName, string>>;

export function OrganizationRegister() {
  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [stateName, setStateName] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const cities = getCitiesForState(stateName);

  const stepOneErrors: FieldErrors = {};
  if (!name.trim()) stepOneErrors.name = 'Enter your organization name.';
  if (!email.trim()) stepOneErrors.email = 'Enter your organization email address.';
  else if (!EMAIL_PATTERN.test(email.trim())) stepOneErrors.email = 'Enter a valid organization email address.';
  if (!phone.trim()) stepOneErrors.phone = 'Enter your organization phone number.';
  else if (!PHONE_PATTERN.test(phone)) stepOneErrors.phone = 'Enter a valid 11-digit phone number.';
  if (!stateName) stepOneErrors.state = 'Select your state.';
  if (!city) stepOneErrors.city = 'Select your city.';
  if (!address.trim()) stepOneErrors.address = 'Enter your organization address.';

  const stepTwoErrors: FieldErrors = {};
  if (!password) stepTwoErrors.password = 'Enter a password.';
  else if (password.length < PASSWORD_MIN_LENGTH) {
    stepTwoErrors.password = `Use at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  if (!confirmPassword) stepTwoErrors.confirm = 'Confirm your password.';
  else if (confirmPassword !== password) stepTwoErrors.confirm = 'The passwords do not match.';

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
      name: true,
      email: true,
      phone: true,
      state: true,
      city: true,
      address: true,
    }));
    if (!isStepOneValid) return;
    setStep(2);
  };

  const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched((current) => ({ ...current, password: true, confirm: true, terms: true }));
    if (!isStepTwoValid || loading) return;

    setSubmitError(null);
    setLoading(true);
    try {
      await registerOrganization({
        organizationName: name.trim(),
        email: email.trim(),
        phone,
        state: stateName,
        city,
        address: address.trim(),
        password,
      });
      navigate(`/organization/verify-email?email=${encodeURIComponent(email.trim())}`);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <OrganizationAuthLayout
      {...ORGANIZATION_BRAND}
      backTo="/organization/sign-in"
      backLabel="Back to Organization Sign In"
    >
      <OrganizationPortalBadge />

      <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
        Create your organization account
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
        {step === 1
          ? 'Register your organization to post SIWES opportunities and connect with students.'
          : `Choose a password of at least ${PASSWORD_MIN_LENGTH} characters for your organization account.`}
      </p>

      <div className="mt-6" aria-hidden="true">
        <div className="flex items-center gap-1.5">
          <span className={`h-1 flex-1 rounded-full ${step >= 1 ? 'bg-oxford' : 'bg-divider'}`} />
          <span className={`h-1 flex-1 rounded-full ${step >= 2 ? 'bg-oxford' : 'bg-divider'}`} />
        </div>
        <p className="mt-2 text-xs font-medium text-ink-muted">
          Step {step} of 2 · {step === 1 ? 'Organization details' : 'Account security'}
        </p>
      </div>

      {step === 1 ? (
        <form onSubmit={handleNext} noValidate className="mt-6 flex flex-col gap-5">
          <AuthInput
            id="organization-name"
            name="organizationName"
            type="text"
            label="Organization name"
            placeholder="e.g. Acme Nigeria Ltd"
            icon={Building2}
            autoComplete="organization"
            value={name}
            error={errorFor('name', stepOneErrors)}
            disabled={loading}
            onChange={(event) => {
              setName(event.target.value);
              setSubmitError(null);
            }}
            onBlur={() => markTouched('name')}
          />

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
            error={errorFor('email', stepOneErrors)}
            disabled={loading}
            onChange={(event) => {
              setEmail(event.target.value);
              setSubmitError(null);
            }}
            onBlur={() => markTouched('email')}
          />

          <AuthInput
            id="organization-phone"
            name="phone"
            type="tel"
            label="Organization phone number"
            placeholder="08012345678"
            icon={Phone}
            autoComplete="tel"
            inputMode="numeric"
            value={phone}
            error={errorFor('phone', stepOneErrors)}
            disabled={loading}
            onChange={(event) => {
              setPhone(event.target.value.replace(/\D/g, '').slice(0, 11));
              setSubmitError(null);
            }}
            onBlur={() => markTouched('phone')}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <SelectField
              id="organization-state"
              name="state"
              label="State"
              placeholder="Select state"
              options={NIGERIA_STATES}
              value={stateName}
              error={errorFor('state', stepOneErrors)}
              disabled={loading}
              onChange={(event) => {
                setStateName(event.target.value);
                setCity('');
                setTouched((current) => ({ ...current, city: false }));
                setSubmitError(null);
              }}
              onBlur={() => markTouched('state')}
            />

            <SelectField
              id="organization-city"
              name="city"
              label="City"
              placeholder={stateName ? 'Select city' : 'Select state first'}
              options={cities}
              value={city}
              error={errorFor('city', stepOneErrors)}
              disabled={loading || !stateName}
              onChange={(event) => {
                setCity(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('city')}
            />
          </div>

          <AuthInput
            id="organization-address"
            name="address"
            type="text"
            label="Address"
            placeholder="Street address, building, area"
            icon={MapPin}
            autoComplete="street-address"
            value={address}
            error={errorFor('address', stepOneErrors)}
            disabled={loading}
            onChange={(event) => {
              setAddress(event.target.value);
              setSubmitError(null);
            }}
            onBlur={() => markTouched('address')}
          />

          <PrimaryButton type="submit" disabled={!isStepOneValid || loading}>
            Next
          </PrimaryButton>
        </form>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-md py-1 text-sm font-medium text-ink-secondary transition-colors hover:text-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
          >
            <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
            Back to organization details
          </button>

          <form onSubmit={handleRegister} noValidate className="mt-5 flex flex-col gap-5">
            {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

            <PasswordInput
              id="organization-password"
              name="password"
              label="Password"
              placeholder="Create a password"
              autoComplete="new-password"
              value={password}
              error={errorFor('password', stepTwoErrors)}
              disabled={loading}
              onChange={(event) => {
                setPassword(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('password')}
            />

            <PasswordInput
              id="organization-confirm-password"
              name="confirmPassword"
              label="Confirm password"
              placeholder="Re-enter your password"
              autoComplete="new-password"
              value={confirmPassword}
              error={errorFor('confirm', stepTwoErrors)}
              disabled={loading}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setSubmitError(null);
              }}
              onBlur={() => markTouched('confirm')}
            />

            <div>
              <div className="flex items-start gap-3">
                <input
                  id="organization-terms"
                  name="terms"
                  type="checkbox"
                  checked={termsAccepted}
                  disabled={loading}
                  onChange={(event) => {
                    setTermsAccepted(event.target.checked);
                    setSubmitError(null);
                  }}
                  aria-invalid={errorFor('terms', stepTwoErrors) ? true : undefined}
                  aria-describedby={
                    errorFor('terms', stepTwoErrors) ? 'organization-terms-error' : undefined
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-inputborder accent-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed"
                />
                <p className="text-sm leading-relaxed text-ink-secondary">
                  <label htmlFor="organization-terms" className="cursor-pointer">
                    I have read and agree to the
                  </label>{' '}
                  <a
                    href="/organization/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
                  >
                    Terms and Conditions
                  </a>{' '}
                  and{' '}
                  <a
                    href="/organization/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>
              {errorFor('terms', stepTwoErrors) ? (
                <p
                  id="organization-terms-error"
                  role="alert"
                  className="mt-1.5 text-[13px] font-medium leading-relaxed text-status-error"
                >
                  {errorFor('terms', stepTwoErrors)}
                </p>
              ) : null}
            </div>

            <p className="text-center text-sm text-ink-secondary">
              Already have an account?{' '}
              <Link
                to="/organization/sign-in"
                className="rounded-sm font-semibold text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
              >
                Sign in
              </Link>
            </p>

            <PrimaryButton
              type="submit"
              loading={loading}
              loadingLabel="Creating account…"
              disabled={!isStepTwoValid || loading}
            >
              Register
            </PrimaryButton>
          </form>
        </>
      )}
    </OrganizationAuthLayout>
  );
}
