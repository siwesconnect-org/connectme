import { LegalDocument } from '../../components/auth/LegalDocument';
import { PRIVACY_POLICY } from '../../data/legalContent';

export function OrganizationPrivacyPolicy() {
  return (
    <LegalDocument
      document={PRIVACY_POLICY}
      backTo="/organization/register"
      backLabel="Back to registration"
      otherDocument={{
        to: '/organization/terms',
        label: 'Terms and Conditions',
      }}
    />
  );
}
