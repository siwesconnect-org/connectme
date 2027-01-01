import { useEffect, useRef, useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { saveProfilePrivacy } from '../../../../services/studentSettingsApi';
import { PRIVACY_FIELD_DEFINITIONS } from '../privacyFields';
import type {
  PrivacyFieldKey,
  PrivacyFieldVisibility,
  ProfilePrivacySettings,
} from '../types';
import { SettingsErrorAlert } from './FeedbackMessage';
import { SettingsToggle } from './SettingsToggle';

type SharingControlsProps = {
  studentId: string;
  initialPrivacy: ProfilePrivacySettings;
  onClose: () => void;
  onSaved: (privacy: ProfilePrivacySettings) => void;
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SharingControls({
  studentId,
  initialPrivacy,
  onClose,
  onSaved,
}: SharingControlsProps) {
  const [fields, setFields] = useState<PrivacyFieldVisibility>(initialPrivacy.fields);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const savingRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Moves focus into the dialog and restores it to the opening control on close.
  useEffect(() => {
    const previousActive = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.focus();
    return () => {
      if (previousActive && previousActive.isConnected) {
        previousActive.focus();
      }
    };
  }, []);

  // Locks body scroll, traps Tab focus, and closes on Escape only when not saving.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (!savingRef.current) onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const requestClose = () => {
    if (savingRef.current) return;
    onCloseRef.current();
  };

  const toggleField = (key: PrivacyFieldKey, next: boolean) => {
    setFields((previous) => ({ ...previous, [key]: next }));
    setError(null);
  };

  const handleSave = async () => {
    if (savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setError(null);
    try {
      const saved = await saveProfilePrivacy(studentId, {
        shareProfileSections: initialPrivacy.shareProfileSections,
        fields,
      });
      onSaved(saved);
    } catch (caught: unknown) {
      setError(
        caught instanceof Error && caught.message
          ? caught.message
          : 'Sharing controls could not be saved. Please try again.',
      );
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy/40 p-0 sm:items-center sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sharing-controls-title"
        tabIndex={-1}
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white shadow-xl outline-none sm:rounded-xl"
      >
        <header className="flex min-h-[56px] items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
          <h2
            id="sharing-controls-title"
            className="text-[15px] font-semibold tracking-[-0.01em] text-navy"
          >
            Manage sharing controls
          </h2>
          <button
            type="button"
            onClick={requestClose}
            disabled={saving}
            aria-label="Close sharing controls"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald/30 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <X aria-hidden="true" size={17} strokeWidth={1.75} />
          </button>
        </header>

        <div className="overflow-y-auto px-5 py-4">
          <p className="text-[12px] leading-relaxed text-slate-500">
            Turn on the fields you want to share with organizations. Fields are shared only when
            &ldquo;Share profile sections&rdquo; is on.
          </p>
          {!initialPrivacy.shareProfileSections && (
            <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-slate-600">
              Profile sharing is currently off. These field choices apply when you turn it on.
            </p>
          )}

          <ul className="mt-3 divide-y divide-slate-100">
            {PRIVACY_FIELD_DEFINITIONS.map((field) => (
              <li key={field.key} className="flex items-start justify-between gap-4 py-3.5">
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-navy">{field.label}</p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-500">
                    {field.description}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-center gap-1">
                  <SettingsToggle
                    checked={fields[field.key]}
                    onChange={(next) => toggleField(field.key, next)}
                    label={`${field.label}: ${fields[field.key] ? 'shared' : 'private'}`}
                    disabled={saving}
                  />
                  <span className="text-[10.5px] font-medium text-slate-500">
                    {fields[field.key] ? 'Shared' : 'Private'}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {error && (
            <div className="mt-3">
              <SettingsErrorAlert message={error} />
            </div>
          )}
        </div>

        <footer className="flex flex-col-reverse gap-2 border-t border-slate-100 px-5 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={requestClose}
            disabled={saving}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => void handleSave()}
            disabled={saving}
            aria-busy={saving}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-navy px-4 text-[13px] font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {saving ? (
              <>
                <Loader2 aria-hidden="true" size={15} strokeWidth={2} className="animate-spin" />
                Saving...
              </>
            ) : (
              'Save sharing controls'
            )}
          </button>
        </footer>
      </div>
    </div>
  );
}
