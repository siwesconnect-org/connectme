import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { updateStudentPassword } from '../../../../services/studentSettingsApi';
import { SettingsCard } from './SettingsCard';
import {
  SettingsErrorAlert,
  SettingsInfoNote,
  SettingsSuccessAlert,
} from './FeedbackMessage';
import { FieldError, errorFieldClass, normalFieldClass } from './fieldStyles';

type FieldName = 'currentPassword' | 'newPassword' | 'confirmPassword';
type FieldErrors = Partial<Record<FieldName, string>>;

type PasswordFieldProps = {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  autoComplete: string;
  error?: string;
  onChange: (value: string) => void;
  show: boolean;
  onToggleShow: () => void;
};

function PasswordField({
  id,
  label,
  value,
  placeholder,
  autoComplete,
  error,
  onChange,
  show,
  onToggleShow,
}: PasswordFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[12px] font-semibold text-navy">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${error ? errorFieldClass : normalFieldClass} pr-11`}
        />
        <button
          type="button"
          onClick={onToggleShow}
          aria-label={show ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          aria-pressed={show}
          className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald/30"
        >
          {show ? (
            <EyeOff aria-hidden="true" size={16} strokeWidth={1.75} />
          ) : (
            <Eye aria-hidden="true" size={16} strokeWidth={1.75} />
          )}
        </button>
      </div>
      {error && <FieldError id={`${id}-error`} message={error} />}
    </div>
  );
}

export function PasswordSecurity() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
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

    if (!currentPassword) {
      next.currentPassword = 'Enter your current password.';
    }
    if (!newPassword) {
      next.newPassword = 'Enter a new password.';
    } else if (newPassword.length < 8) {
      next.newPassword = 'Your new password must be at least 8 characters.';
    } else if (currentPassword && newPassword === currentPassword) {
      next.newPassword = 'Your new password must be different from your current password.';
    }
    if (!confirmPassword) {
      next.confirmPassword = 'Confirm your new password.';
    } else if (newPassword && confirmPassword !== newPassword) {
      next.confirmPassword = 'Passwords do not match.';
    }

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
      await updateStudentPassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setErrors({});
      setSuccessMessage('Your password was updated.');
    } catch (error: unknown) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : 'Your password could not be updated. Please try again.',
      );
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  return (
    <SettingsCard icon={Lock} title="Password & security">
      <form onSubmit={handleSubmit} noValidate className="space-y-4 px-5 py-5">
        <PasswordField
          id="settings-current-password"
          label="Current password"
          value={currentPassword}
          placeholder="Enter current password"
          autoComplete="current-password"
          error={errors.currentPassword}
          onChange={(value) => {
            setCurrentPassword(value);
            clearFieldError('currentPassword');
          }}
          show={showCurrent}
          onToggleShow={() => setShowCurrent((value) => !value)}
        />

        <PasswordField
          id="settings-new-password"
          label="New password"
          value={newPassword}
          placeholder="Enter new password"
          autoComplete="new-password"
          error={errors.newPassword}
          onChange={(value) => {
            setNewPassword(value);
            clearFieldError('newPassword');
          }}
          show={showNew}
          onToggleShow={() => setShowNew((value) => !value)}
        />

        <PasswordField
          id="settings-confirm-password"
          label="Confirm new password"
          value={confirmPassword}
          placeholder="Re-enter new password"
          autoComplete="new-password"
          error={errors.confirmPassword}
          onChange={(value) => {
            setConfirmPassword(value);
            clearFieldError('confirmPassword');
          }}
          show={showConfirm}
          onToggleShow={() => setShowConfirm((value) => !value)}
        />

        <p className="text-[11.5px] leading-relaxed text-slate-500">
          Use at least 8 characters. Password changes need a backend endpoint that does not exist
          yet.
        </p>

        {submitError && <SettingsErrorAlert message={submitError} />}
        {successMessage && <SettingsSuccessAlert message={successMessage} />}

        <SettingsInfoNote message="Integration pending: no password update endpoint is connected yet, so submitting this form will not change your password." />

        <button
          type="submit"
          disabled={saving}
          aria-busy={saving}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-navy bg-white px-4 text-[13px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {saving ? (
            <>
              <Loader2 aria-hidden="true" size={15} strokeWidth={2} className="animate-spin" />
              Updating...
            </>
          ) : (
            'Update password'
          )}
        </button>
      </form>
    </SettingsCard>
  );
}
