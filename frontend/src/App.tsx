import { useEffect } from 'react';
import { useRoute } from './router';
import { OrganizationForgotPassword } from './organizations/auth/forgot-password';
import { OrganizationVerifyEmail } from './organizations/auth/email-verification';
import { OrganizationLogin } from './organizations/auth/login';
import { OrganizationRegister } from './organizations/auth/register';
import { OrganizationTerms } from './organizations/auth/terms';
import { OrganizationPrivacyPolicy } from './organizations/auth/privacy-policy';
import { InfoPage } from './components/auth/InfoPage';

const DEFAULT_ROUTE = '/organization/forgot-password';

export default function App() {
  const path = useRoute();

  useEffect(() => {
    if (path === '/' || path === '') {
      window.history.replaceState({}, '', DEFAULT_ROUTE);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  }, [path]);

  switch (path) {
    case '/organization/forgot-password':
      return <OrganizationForgotPassword />;
    case '/organization/verify-email':
      return <OrganizationVerifyEmail />;
    case '/organization/register':
      return <OrganizationRegister />;
    case '/organization/login':
    case '/organization/sign-in':
      return <OrganizationLogin />;
    case '/organization/terms':
      return <OrganizationTerms />;
    case '/organization/privacy-policy':
      return <OrganizationPrivacyPolicy />;
    case '/organization/profile':
      return (
        <InfoPage
          title="Organization Profile"
          description="Complete your organization profile to publish SIWES vacancies and manage student applications."
        />
      );
    default:
      return <OrganizationForgotPassword />;
  }
}
