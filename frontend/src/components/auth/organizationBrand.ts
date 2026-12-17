import { BriefcaseBusiness, ShieldCheck, Users } from 'lucide-react';
import type { BrandFeature } from './BrandPanel';

/** Brand panel copy shared by the Organization Portal authentication pages. */
export const ORGANIZATION_BRAND: {
  headline: string;
  description: string;
  features: BrandFeature[];
} = {
  headline: 'Build trust. Connect with talent.',
  description:
    'Create your organization account on SIWES Connect. Publish placement opportunities, review student applications and manage your hiring journey in one place.',
  features: [
    {
      icon: ShieldCheck,
      title: 'Verified Organization',
      description: 'Establish trust through verified organization details.',
    },
    {
      icon: Users,
      title: 'Discover Student Talent',
      description: 'Connect with students seeking valuable SIWES placement opportunities.',
    },
    {
      icon: BriefcaseBusiness,
      title: 'Manage Applications',
      description: "Review applications and manage your organization's placement opportunities.",
    },
  ],
};
