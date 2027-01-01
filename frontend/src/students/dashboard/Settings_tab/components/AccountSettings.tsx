import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Loader2, UserRound } from 'lucide-react';
import { saveAccountSettings } from '../../../../services/studentSettingsApi';
import type { AccountSettingsValues } from '../types';
import { SettingsCard } from './SettingsCard';
import { SettingsErrorAlert, SettingsSuccessAlert } from './FeedbackMessage';
import { FieldError, errorFieldClass, normalFieldClass } from './fieldStyles';

type AccountSettingsProps = {
  studentId: string;
  currentEmail: string;
  initialValues: AccountSettingsValues;
  onProfileUpdated?: () => void;
};

type FieldName = 'fullName' | 'email' | 'phoneNumber';
type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidPhone(raw: string): boolean {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 11) return false;
  if (digits.startsWith('234')) digits = digits.slice(3);
  else if (digits.startsWith('0')) digits = digits.slice(1);
  return digits.length === 10;
}

export function AccountSettings({
  studentId,
  currentEmail,
  initialValues,
  onProfileUpdated,
}: AccountSettingsProps) {
  const [fullName, setFullName] = useState(initialValues.fullName);
  const [email, setEmail] = useState(initialValues.email);
  const [phoneNumber, setPhoneNumber] = useState(initialValues.phoneNumber);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const savingRef = useRef(false);

  const clearFieldError = (field: FieldName) => {
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const name = fullName.trim();
    const mail = email.trim();
    const phone = phoneNumber.trim();

    if (!name) next.fullName = 'Enter your full name.';
    else if (name.length < 2) next.fullName = 'Full name is too short.';

    if (!mail) next.email = 'Enter your email address.';
    else if (!EMAIL_PATTERN.test(mail)) next.email = 'Enter a valid email address.';

    if (!phone) next.phoneNumber = 'Enter your phone number.';
    else if (!isValidPhone(phone)) next.phoneNumber = 'Enter a valid phone number.';

    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (savingRef.current) return;

    setSuccessMessage(null);
    setSubmitError(null);

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    savingRef.current = true;
    setSaving(true);
    try {
      const result = await saveAccountSettings({
        studentId,
        currentEmail,
        values: {
          fullName: fullName.trim(),
          email: email.trim(),
          phoneNumber: phoneNumber.trim(),
        },
      });
      setFullName(result.account.fullName);
      setPhoneNumber(result.account.phoneNumber);
      if (!result.emailChangePending) {
        setEmail(result.account.email);
      }
      setErrors({});
      onProfileUpdated?.();
      setSuccessMessage(
        result.emailChangePending
          ? 'Your name and phone number were saved. Your email address was not changed because email updates are not available yet.'
          : 'Your account settings were saved.',
      );
    } catch (error: unknown) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : 'Your account settings could not be saved. Check your connection and try again.',
      );
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  return (
    <SettingsCard icon={UserRound} title="Account settings">
      <form onSubmit={handleSubmit} noValidate className="space-y-4 px-5 py-5">
        <div>
          <label htmlFor="settings-full-name" className="mb-1.5 block text-[12px] font-semibold text-navy">
            Full name
          </label>
          <input
            id="settings-full-name"
            type="text"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value);
              clearFieldError('fullName');
            }}
            autoComplete="name"
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={errors.fullName ? 'settings-full-name-error' : undefined}
            className={errors.fullName ? errorFieldClass : normalFieldClass}
          />
          {errors.fullName && (
            <FieldError id="settings-full-name-error" message={errors.fullName} />
          )}
        </div>

        <div>
          <label htmlFor="settings-email" className="mb-1.5 block text-[12px] font-semibold text-navy">
            Email address
          </label>
          <input
            id="settings-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearFieldError('email');
            }}
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={
              errors.email ? 'settings-email-error' : 'settings-email-hint'
            }
            className={errors.email ? errorFieldClass : normalFieldClass}
          />
          <p id="settings-email-hint" className="mt-1.5 text-[11.5px] text-slate-500">
            Email changes are not available yet and need a verified backend endpoint.
          </p>
          {errors.email && <FieldError id="settings-email-error" message={errors.email} />}
        </div>

        <div>
          <label htmlFor="settings-phone" className="mb-1.5 block text-[12px] font-semibold text-navy">
            Phone number
          </label>
          <input
            id="settings-phone"
            type="tel"
            inputMode="tel"
            value={phoneNumber}
            onChange={(event) => {
              setPhoneNumber(event.target.value);
              clearFieldError('phoneNumber');
            }}
            autoComplete="tel"
            placeholder="e.g. 0803 555 0142"
            aria-invalid={errors.phoneNumber ? true : undefined}
            aria-describedby={errors.phoneNumber ? 'settings-phone-error' : undefined}
            className={errors.phoneNumber ? errorFieldClass : normalFieldClass}
          />
          {errors.phoneNumber && (
            <FieldError id="settings-phone-error" message={errors.phoneNumber} />
          )}
        </div>

        {submitError && <SettingsErrorAlert message={submitError} />}
        {successMessage && <SettingsSuccessAlert message={successMessage} />}

        <button
          type="submit"
          disabled={saving}
          aria-busy={saving}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 text-[13px] font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {saving ? (
            <>
              <Loader2 aria-hidden="true" size={15} strokeWidth={2} className="animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Check aria-hidden="true" size={15} strokeWidth={2} />
              Save account settings
            </>
          )}
        </button>
      </form>
    </SettingsCard>
  );
}
