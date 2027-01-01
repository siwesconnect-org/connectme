import { useRef, useState } from 'react';
import { Loader2, Settings, ShieldCheck } from 'lucide-react';
import { saveProfilePrivacy } from '../../../../services/studentSettingsApi';
import { PRIVACY_FIELD_DEFINITIONS } from '../privacyFields';
import type { ProfilePrivacySettings as Privacy } from '../types';
import { SharingControls } from './SharingControls';
import { SettingsCard } from './SettingsCard';
import { SettingsToggle } from './SettingsToggle';
import { SettingsErrorAlert, SettingsSuccessAlert } from './FeedbackMessage';

type ProfilePrivacyProps = {
  studentId: string;
  initialPrivacy: Privacy;
};

const FIXTURE_NOTICE =
  'Sharing controls updated for this session. They are not saved to the server yet.';

function summarizePrivacy(privacy: Privacy): string {
  if (!privacy.shareProfileSections) {
    return 'Profile sharing is off. No profile fields are shared.';
  }
  const sharedFields = PRIVACY_FIELD_DEFINITIONS.filter(
    (field) => privacy.fields[field.key],
  ).map((field) => field.label.toLowerCase());
  const privateFields = PRIVACY_FIELD_DEFINITIONS.filter(
    (field) => !privacy.fields[field.key],
  ).map((field) => field.label.toLowerCase());

  if (sharedFields.length === 0) {
    return 'Profile sharing is on, but no fields are selected to share.';
  }
  if (privateFields.length === 0) {
    return `Profile sharing is on. Shared fields: ${sharedFields.join(', ')}.`;
  }
  return `Profile sharing is on. Shared fields: ${sharedFields.join(', ')}. Private fields: ${privateFields.join(', ')}.`;
}

export function ProfilePrivacy({ studentId, initialPrivacy }: ProfilePrivacyProps) {
  const [privacy, setPrivacy] = useState<Privacy>(initialPrivacy);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const savingRef = useRef(false);

  const savePrivacy = async (next: Privacy, successText: string) => {
    if (savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const saved = await saveProfilePrivacy(studentId, next);
      setPrivacy(saved);
      setSuccessMessage(successText);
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

  const handleMasterToggle = (next: boolean) => {
    void savePrivacy(
      { shareProfileSections: next, fields: privacy.fields },
      next
        ? `Profile sharing enabled for this session. ${FIXTURE_NOTICE}`
        : `Profile sharing disabled for this session. ${FIXTURE_NOTICE}`,
    );
  };

  const handleModalSaved = (saved: Privacy) => {
    setPrivacy(saved);
    setModalOpen(false);
    setError(null);
    setSuccessMessage(FIXTURE_NOTICE);
  };

  const handleOpenSharingControls = () => {
    if (savingRef.current) return;
    setModalOpen(true);
  };

  const summary = summarizePrivacy(privacy);

  return (
    <>
      <SettingsCard icon={ShieldCheck} title="Profile & privacy">
        <div className="flex items-start justify-between gap-4 px-5 py-4">
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-navy">Share profile sections</p>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-500">
              Turn this on to share selected fields with organizations. When this is off, no
              profile fields are shared.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-center gap-1">
            <SettingsToggle
              checked={privacy.shareProfileSections}
              onChange={handleMasterToggle}
              label={`Share profile sections: ${privacy.shareProfileSections ? 'on' : 'off'}`}
              disabled={saving}
            />
            <span className="text-[10.5px] font-medium text-slate-500">
              {privacy.shareProfileSections ? 'On' : 'Off'}
            </span>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-100 px-5 py-4">
          <p className="text-[11.5px] leading-relaxed text-slate-500">{summary}</p>

          <button
            type="button"
            onClick={handleOpenSharingControls}
            disabled={saving}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-navy/80 bg-white px-4 text-[12.5px] font-semibold text-navy transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            <Settings aria-hidden="true" size={14} strokeWidth={1.75} />
            Manage sharing controls
          </button>

          {saving && (
            <p role="status" className="flex items-center gap-2 text-[12px] text-slate-500">
              <Loader2 aria-hidden="true" size={13} strokeWidth={2} className="animate-spin" />
              Saving sharing controls...
            </p>
          )}
          {error && <SettingsErrorAlert message={error} />}
          {successMessage && <SettingsSuccessAlert message={successMessage} />}
        </div>
      </SettingsCard>

      {modalOpen && (
        <SharingControls
          studentId={studentId}
          initialPrivacy={privacy}
          onClose={() => setModalOpen(false)}
          onSaved={handleModalSaved}
        />
      )}
    </>
  );
}
