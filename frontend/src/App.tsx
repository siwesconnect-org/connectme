import { useRoute } from './router';
import { GoogleCallback } from './components/auth/GoogleCallback';
import BuiltForBothSides from './components/landing/BuiltForBothSides';
import CtaBanner from './components/landing/CtaBanner';
import FeatureStrip from './components/landing/FeatureStrip';
import Footer from './components/landing/Footer';
import Header from './components/landing/Header';
import Hero from './components/landing/Hero';
import HowItWorks from './components/landing/HowItWorks';
import Opportunities from './components/landing/Opportunities';
import PlatformSection from './components/landing/PlatformSection';
import { OrganizationForgotPassword } from './organizations/auth/forgot-password';
import { OrganizationVerifyEmail } from './organizations/auth/email-verification';
import { OrganizationLogin } from './organizations/auth/login';
import { OrganizationRegister } from './organizations/auth/register';
import { OrganizationTerms } from './organizations/auth/terms';
import { OrganizationPrivacyPolicy } from './organizations/auth/privacy-policy';
import { OrganizationCompleteProfile } from './organizations/auth/complete-profile';
import { OrganizationDashboard } from './organizations/dashboard/dashboard';
import { StudentLogin } from './students/auth/login';
import { StudentRegister } from './students/auth/register';
import { StudentVerifyEmail } from './students/auth/email-verification';
import { StudentForgotPassword } from './students/auth/forgot-password';
import { StudentCompleteProfile } from './students/auth/complete-profile';
import { StudentDashboard } from './students/dashboard/dashboard';

function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-navy antialiased">
      <Header />
      <main>
        <Hero />
        <FeatureStrip />
        <PlatformSection />
        <HowItWorks />
        <Opportunities />
        <BuiltForBothSides />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const path = useRoute();

  switch (path) {
    case '/auth/google/callback':
      return <GoogleCallback />;
    case '/student/login':
    case '/student/sign-in':
      return <StudentLogin />;
    case '/student/register':
      return <StudentRegister />;
    case '/student/forgot-password':
      return <StudentForgotPassword />;
    case '/student/verify-email':
      return <StudentVerifyEmail />;
    case '/student/complete-profile':
      return <StudentCompleteProfile />;
    case '/student/dashboard':
    case '/student/dashboard/overview':
    case '/student/dashboard/profile-completion':
    case '/student/dashboard/applications':
    case '/student/dashboard/organizations':
    case '/student/dashboard/messages':
    case '/student/dashboard/notifications':
    case '/student/dashboard/activity-logbook':
    case '/student/dashboard/reviews':
    case '/student/dashboard/settings':
      return <StudentDashboard />;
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
    case '/organization/complete-profile':
      return <OrganizationCompleteProfile />;
    case '/organization/dashboard':
    case '/organization/profile':
      return <OrganizationDashboard />;
    default:
      return <LandingPage />;
  }
}
