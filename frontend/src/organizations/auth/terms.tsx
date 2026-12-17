import { LegalDocument } from '../../components/auth/LegalDocument';
import { TERMS_AND_CONDITIONS } from '../../data/legalContent';

export function OrganizationTerms() {
  return (
    <LegalDocument
      document={TERMS_AND_CONDITIONS}
      backTo="/organization/register"
      backLabel="Back to registration"
      otherDocument={{
        to: '/organization/privacy-policy',
        label: 'Privacy Policy',
      }}
    />
  );
}
