/**
 * Student Dashboard Applications data boundary.
 *
 * IMPORTANT: Backend application endpoints do not exist yet (the Express API
 * has no student applications route). Until they do, this module resolves an
 * async DEVELOPMENT FIXTURE so the Applications UI is fully functional. The
 * fixture is not live account data.
 *
 * When the backend is ready, replace the body of `fetchStudentApplications`
 * with a call through `apiRequest` (from `./api`) and map the response to
 * `StudentApplication[]`. No Applications component needs to change.
 */
import type {
  StudentApplication,
  StudentApplicationsInput,
} from '../students/dashboard/Applications_tab/types';

/** Indicates the Applications tab is currently backed by local development fixtures. */
export const STUDENT_APPLICATIONS_USES_DEV_FIXTURE = true;

const FIXTURE_DELAY_MS = 450;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

/* -------------------------------------------------------------------------- */
/* Development fixtures (replace when backend endpoints are available)        */
/* -------------------------------------------------------------------------- */

function fixtureApplications(): StudentApplication[] {
  return [
    {
      id: 'fixture-app-1',
      opportunityId: 'fixture-opp-1',
      opportunityTitle: 'Frontend Developer Intern',
      organizationName: 'Kestrel Systems Hub',
      organizationLogoUrl: null,
      submittedAt: '2026-12-10T09:00:00.000Z',
      status: 'shortlisted',
      opportunityField: 'Frontend Development',
      location: 'Benin City',
      organizationResponse:
        'Congratulations! Your application has been shortlisted. Our team will contact you shortly with the next steps.',
    },
    {
      id: 'fixture-app-2',
      opportunityId: 'fixture-opp-2',
      opportunityTitle: 'Engineering Placement Student',
      organizationName: 'Apex Grid Engineering',
      organizationLogoUrl: null,
      submittedAt: '2026-12-08T09:00:00.000Z',
      status: 'pending',
      opportunityField: 'Engineering',
      location: 'Warri',
      organizationResponse: null,
    },
    {
      id: 'fixture-app-3',
      opportunityId: 'fixture-opp-3',
      opportunityTitle: 'Biotechnology Research Assistant',
      organizationName: 'Verdant BioLabs Ltd',
      organizationLogoUrl: null,
      submittedAt: '2026-12-02T09:00:00.000Z',
      status: 'accepted',
      opportunityField: 'Biotechnology',
      location: 'Benin City',
      organizationResponse:
        'Your application has been accepted. Welcome to Verdant BioLabs Ltd. We will contact you with onboarding details.',
    },
  ];
}

/* -------------------------------------------------------------------------- */
/* Public boundary                                                            */
/* -------------------------------------------------------------------------- */

/** Loads the applications for the signed-in student. */
export async function fetchStudentApplications(
  _input: StudentApplicationsInput,
): Promise<StudentApplication[]> {
  await wait(FIXTURE_DELAY_MS);

  // TODO(backend integration): replace fixture with an authenticated apiRequest GET.
  return fixtureApplications();
}
