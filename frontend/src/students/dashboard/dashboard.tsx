import { useEffect, useState } from 'react';
import { DashboardPlaceholder } from '../../components/DashboardPlaceholder';
import { navigate } from '../../router';
import { getStoredAuth } from '../../services/api';
import { signOutStudent } from '../../services/authApi';

export function StudentDashboard() {
  const [stored] = useState(() => getStoredAuth());
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!stored || stored.user.role !== 'STUDENT') {
      navigate('/student/login');
      return;
    }
    if (!stored.profileCompleted) {
      navigate('/student/complete-profile');
    }
  }, [stored]);

  if (!stored || stored.user.role !== 'STUDENT' || !stored.profileCompleted) {
    return null;
  }

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    await signOutStudent();
    navigate('/student/login');
  };

  return (
    <DashboardPlaceholder
      portalLabel="Student Portal"
      email={stored.user.email}
      onSignOut={handleSignOut}
      signingOut={signingOut}
    />
  );
}
