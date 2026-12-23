import { useEffect, useState } from 'react';
import { DashboardPlaceholder } from '../../components/DashboardPlaceholder';
import { navigate } from '../../router';
import { getStoredAuth } from '../../services/api';
import { signOutOrganization } from '../../services/authApi';

export function OrganizationDashboard() {
  const [stored] = useState(() => getStoredAuth());
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!stored || stored.user.role !== 'ORGANIZATION') {
      navigate('/organization/login');
      return;
    }
    if (!stored.profileCompleted) {
      navigate('/organization/complete-profile');
    }
  }, [stored]);

  if (!stored || stored.user.role !== 'ORGANIZATION' || !stored.profileCompleted) {
    return null;
  }

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    await signOutOrganization();
    navigate('/organization/login');
  };

  return (
    <DashboardPlaceholder
      portalLabel="Organization Portal"
      email={stored.user.email}
      onSignOut={handleSignOut}
      signingOut={signingOut}
    />
  );
}
