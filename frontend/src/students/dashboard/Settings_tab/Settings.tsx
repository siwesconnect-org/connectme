import type { StudentSettingsInput } from './types';
import { useStudentSettings } from './useStudentSettings';
import { AccountSettings } from './components/AccountSettings';
import { PasswordSecurity } from './components/PasswordSecurity';
import { NotificationPreferences } from './components/NotificationPreferences';
import { ProfilePrivacy } from './components/ProfilePrivacy';
import { SettingsError, SettingsSkeleton } from './components/SettingsStates';

type SettingsProps = {
  student: StudentSettingsInput;
  onProfileUpdated?: () => void;
};

export function Settings({ student, onProfileUpdated }: SettingsProps) {
  const { status, data, error, retry } = useStudentSettings(student);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <div>
        <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-emerald">
          Student Dashboard
        </p>
        <h1 className="mt-1 text-[26px] font-bold leading-tight tracking-[-0.025em] text-navy sm:text-[30px]">
          Settings
        </h1>
        <p className="mt-1 text-[13px] text-slate-500">
          Manage your account, security and preferences.
        </p>
      </div>

      {status === 'loading' && <SettingsSkeleton />}

      {status === 'error' && (
        <SettingsError
          message={error ?? 'Something went wrong. Please try again.'}
          onRetry={retry}
        />
      )}

      {status === 'success' && data && (
        <>
          <AccountSettings
            studentId={student.id}
            currentEmail={student.email}
            initialValues={data.account}
            onProfileUpdated={onProfileUpdated}
          />
          <PasswordSecurity />
          <NotificationPreferences
            studentId={student.id}
            initialPreferences={data.notificationPreferences}
          />
          <ProfilePrivacy studentId={student.id} initialPrivacy={data.privacy} />
        </>
      )}
    </div>
  );
}
