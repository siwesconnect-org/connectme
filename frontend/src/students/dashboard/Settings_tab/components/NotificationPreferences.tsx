import { useRef, useState } from 'react';
import { Bell, Loader2 } from 'lucide-react';
import { saveNotificationPreferences } from '../../../../services/studentSettingsApi';
import type { NotificationPreferenceKey, NotificationPreferences as Preferences } from '../types';
import { SettingsCard } from './SettingsCard';
import { SettingsToggle } from './SettingsToggle';
import { SettingsErrorAlert, SettingsSuccessAlert } from './FeedbackMessage';

type NotificationPreferencesProps = {
  studentId: string;
  initialPreferences: Preferences;
};

const PREFERENCE_OPTIONS: {
  key: NotificationPreferenceKey;
  title: string;
  description: string;
}[] = [
  {
    key: 'applicationUpdates',
    title: 'Application updates',
    description: 'Status changes and organization responses.',
  },
  {
    key: 'newMessages',
    title: 'New messages',
    description: 'Messages from organizations and supervisors.',
  },
  {
    key: 'opportunityUpdates',
    title: 'Opportunity updates',
    description: 'New opportunities and announcements.',
  },
];

export function NotificationPreferences({
  studentId,
  initialPreferences,
}: NotificationPreferencesProps) {
  const [preferences, setPreferences] = useState<Preferences>(initialPreferences);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const latestRef = useRef<Preferences>(initialPreferences);
  const savingRef = useRef(false);
  const dirtyRef = useRef(false);

  // Runs one save at a time. If selections change while a save is in flight,
  // the loop saves the latest snapshot again after the current save finishes.
  const runSaveLoop = async () => {
    if (savingRef.current) {
      dirtyRef.current = true;
      return;
    }

    savingRef.current = true;
    setSaving(true);
    try {
      while (dirtyRef.current) {
        dirtyRef.current = false;
        const snapshot = { ...latestRef.current };
        await saveNotificationPreferences(studentId, snapshot);
      }
      setError(null);
      setSuccessMessage(
        'Notification preferences updated for this session. They are not saved to the server yet.',
      );
    } catch (caught: unknown) {
      // Keep the latest selections on screen. They are not stored until a retry succeeds.
      dirtyRef.current = false;
      setError(
        caught instanceof Error && caught.message
          ? caught.message
          : 'Your notification preference could not be saved. Please try again.',
      );
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  const handleToggle = (key: NotificationPreferenceKey, next: boolean) => {
    const updated: Preferences = { ...latestRef.current, [key]: next };
    latestRef.current = updated;
    setPreferences(updated);
    setError(null);
    setSuccessMessage(null);
    dirtyRef.current = true;
    void runSaveLoop();
  };

  const handleRetry = () => {
    setError(null);
    setSuccessMessage(null);
    dirtyRef.current = true;
    void runSaveLoop();
  };

  return (
    <SettingsCard icon={Bell} title="Notification preferences">
      <ul className="divide-y divide-slate-100">
        {PREFERENCE_OPTIONS.map((option) => (
          <li
            key={option.key}
            className="flex items-start justify-between gap-4 px-5 py-4"
          >
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-navy">{option.title}</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-500">
                {option.description}
              </p>
            </div>
            <SettingsToggle
              checked={preferences[option.key]}
              onChange={(next) => handleToggle(option.key, next)}
              label={`${option.title}: ${preferences[option.key] ? 'enabled' : 'disabled'}`}
            />
          </li>
        ))}
      </ul>

      <div className="space-y-3 px-5 pb-5">
        {saving && (
          <p role="status" className="flex items-center gap-2 text-[12px] text-slate-500">
            <Loader2 aria-hidden="true" size={13} strokeWidth={2} className="animate-spin" />
            Saving preferences...
          </p>
        )}
        {error && (
          <div className="space-y-2">
            <SettingsErrorAlert message={error} />
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-navy/80 bg-white px-3.5 text-[12px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
            >
              Try saving again
            </button>
          </div>
        )}
        {successMessage && <SettingsSuccessAlert message={successMessage} />}
      </div>
    </SettingsCard>
  );
}
