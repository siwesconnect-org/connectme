import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Building2, Mail, MapPin, Phone } from 'lucide-react';
import { OrganizationAuthLayout } from '../../components/auth/OrganizationAuthLayout';
import { OrganizationPortalBadge } from '../../components/auth/OrganizationPortalBadge';
import { AuthInput } from '../../components/auth/AuthInput';
import { SelectField } from '../../components/auth/SelectField';
import { AuthAlert } from '../../components/auth/AuthAlert';
import { PrimaryButton } from '../../components/auth/PrimaryButton';
import { ORGANIZATION_BRAND } from '../../components/auth/organizationBrand';
import { navigate } from '../../router';
import { NIGERIA_STATES, getCitiesForState } from '../../data/nigeriaLocations';
import { getStoredAuth } from '../../services/api';
import { updateOrganizationProfile } from '../../services/authApi';

function isValidPhone(raw: string): boolean {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 11) return false;
  if (digits.startsWith('234')) digits = digits.slice(3);
  else if (digits.startsWith('0')) digits = digits.slice(1);
  return digits.length === 10;
}

type FieldName = 'name' | 'phone' | 'state' | 'city' | 'address' | 'terms';
type FieldErrors = Partial<Record<FieldName, string>>;

export function OrganizationCompleteProfile() {
  const [stored] = useState(() => getStoredAuth());
  const profile = stored?.profile ?? {};

  const initialLocation = typeof profile.location === 'string' ? profile.location : '';
  const locationParts = initialLocation.split(',').map((part) => part.trim());
  const initialCity = locationParts.length >= 2 ? locationParts.slice(0, -1).join(', ') : '';
  const initialCandidateState = locationParts.length >= 2 ? locationParts[locationParts.length - 1] : '';
  const initialLocationState =
    initialCandidateState && NIGERIA_STATES.includes(initialCandidateState)
      ? initialCandidateState
      : '';
  const initialCityValue =
    initialLocationState && getCitiesForState(initialLocationState).includes(initialCity)
      ? initialCity
      : '';

  const [name, setName] = useState(
    typeof profile.organization_name === 'string' ? profile.organization_name : '',
  );
  const [phone, setPhone] = useState(
    typeof profile.phone_number === 'string'
      ? profile.phone_number.replace(/\D/g, '').slice(0, 11)
      : '',
  );
  const [stateName, setStateName] = useState(initialLocationState);
  const [city, setCity] = useState(initialCityValue);
  const [address, setAddress] = useState(
    typeof profile.address === 'string' ? profile.address : '',
  );
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const cities = getCitiesForState(stateName);

  useEffect(() => {
    if (!stored || stored.user.role !== 'ORGANIZATION') {
      navigate('/organization/login');
      return;
    }
    if (stored.profileCompleted) {
      navigate('/organization/dashboard');
    }
  }, [stored]);

  const errors: FieldErrors = {};
  if (!name.trim()) errors.name = 'Enter your organization name.';
  if (!phone.trim()) errors.phone = 'Enter your organization phone number.';
  else if (phone.replace(/\D/g, '').length > 11) errors.phone = 'Phone number must not be more than 11 digits.';
  else if (!isValidPhone(phone)) errors.phone = 'Enter a valid phone number.';
  if (!stateName) errors.state = 'Select your state.';
  if (!city) errors.city = 'Select your city.';
  if (!address.trim()) errors.address = 'Enter your organization address.';
  if (!termsAccepted) {
    errors.terms = 'You must accept the Terms and Conditions and Privacy Policy to continue.';
  }

  const isValid = Object.keys(errors).length === 0;

  const markTouched = (field: FieldName) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };
  const errorFor = (field: FieldName) => (touched[field] ? (errors[field] ?? null) : null);

  if (!stored) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ name: true, phone: true, state: true, city: true, address: true, terms: true });
    if (!isValid || loading) {
      if (!isValid) setSubmitError('Please complete the highlighted profile fields to continue.');
      return;
    }

    setSubmitError(null);
    setLoading(true);
    try {
      await updateOrganizationProfile({
        organizationName: name.trim(),
        phone,
        state: stateName,
        city,
        address: address.trim(),
      });
      navigate('/organization/dashboard');
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Could not save your profile. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <OrganizationAuthLayout
      {...ORGANIZATION_BRAND}
      backTo="/organization/login"
      backLabel="Back to Organization Sign In"
    >
      <OrganizationPortalBadge />

      <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
        Complete your organization profile
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
        Your Google account is connected. Add your organization details to unlock your dashboard.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
        {submitError ? <AuthAlert variant="error">{submitError}</AuthAlert> : null}

        <AuthInput
          id="organization-complete-name"
          name="organizationName"
          type="text"
          label="Organization name"
          placeholder="e.g. Acme Nigeria Ltd"
          icon={Building2}
          autoComplete="organization"
          value={name}
          error={errorFor('name')}
          disabled={loading}
          onChange={(event) => {
            setName(event.target.value);
            setSubmitError(null);
          }}
          onBlur={() => markTouched('name')}
        />

        <AuthInput
          id="organization-complete-email"
          name="email"
          type="email"
          label="Organization email"
          icon={Mail}
          value={stored.user.email}
          disabled
          readOnly
        />

        <AuthInput
          id="organization-complete-phone"
          name="phone"
          type="tel"
          label="Organization phone number"
          placeholder="09025968416"
          icon={Phone}
          autoComplete="tel"
          inputMode="numeric"
          maxLength={11}
          value={phone}
          error={errorFor('phone')}
          disabled={loading}
          onChange={(event) => {
            setPhone(event.target.value.replace(/\D/g, '').slice(0, 11));
            setSubmitError(null);
          }}
          onBlur={() => markTouched('phone')}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <SelectField
            id="organization-complete-state"
            name="state"
            label="State"
            placeholder="Select state"
            options={NIGERIA_STATES}
            value={stateName}
            error={errorFor('state')}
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
            id="organization-complete-city"
            name="city"
            label="City"
            placeholder={stateName ? 'Select city' : 'Select state first'}
            options={cities}
            value={city}
            error={errorFor('city')}
            disabled={loading || !stateName}
            onChange={(event) => {
              setCity(event.target.value);
              setSubmitError(null);
            }}
            onBlur={() => markTouched('city')}
          />
        </div>

        <AuthInput
          id="organization-complete-address"
          name="address"
          type="text"
          label="Address"
          placeholder="Street address, building, area"
          icon={MapPin}
          autoComplete="street-address"
          value={address}
          error={errorFor('address')}
          disabled={loading}
          onChange={(event) => {
            setAddress(event.target.value);
            setSubmitError(null);
          }}
          onBlur={() => markTouched('address')}
        />

        <div>
          <div className="flex items-start gap-3">
            <input
              id="organization-complete-terms"
              name="terms"
              type="checkbox"
              checked={termsAccepted}
              disabled={loading}
              onChange={(event) => {
                setTermsAccepted(event.target.checked);
                markTouched('terms');
                setSubmitError(null);
              }}
              aria-invalid={errorFor('terms') ? true : undefined}
              aria-describedby={errorFor('terms') ? 'organization-complete-terms-error' : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-inputborder accent-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed"
            />
            <p className="text-sm leading-relaxed text-ink-secondary">
              <label htmlFor="organization-complete-terms" className="cursor-pointer">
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
          {errorFor('terms') ? (
            <p
              id="organization-complete-terms-error"
              role="alert"
              className="mt-1.5 text-[13px] font-medium leading-relaxed text-status-error"
            >
              {errorFor('terms')}
            </p>
          ) : null}
        </div>

        <PrimaryButton
          type="submit"
          loading={loading}
          loadingLabel="Saving profile…"
          disabled={!isValid || loading}
        >
          Complete Profile
        </PrimaryButton>
      </form>
    </OrganizationAuthLayout>
  );
}
