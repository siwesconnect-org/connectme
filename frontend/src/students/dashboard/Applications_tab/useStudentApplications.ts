import { useCallback, useEffect, useState } from 'react';
import { fetchStudentApplications } from '../../../services/studentApplicationsApi';
import type { StudentApplication, StudentApplicationsInput } from './types';

type ApplicationsState = {
  status: 'loading' | 'success' | 'error';
  applications: StudentApplication[];
  error: string | null;
};

const INITIAL_STATE: ApplicationsState = { status: 'loading', applications: [], error: null };

export function useStudentApplications(input: StudentApplicationsInput) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<ApplicationsState>(INITIAL_STATE);

  useEffect(() => {
    let cancelled = false;
    setState(INITIAL_STATE);

    fetchStudentApplications(input)
      .then((applications) => {
        if (cancelled) return;
        setState({ status: 'success', applications, error: null });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message =
          error instanceof Error && error.message
            ? error.message
            : 'We could not load your applications. Please try again.';
        setState({ status: 'error', applications: [], error: message });
      });

    return () => {
      cancelled = true;
    };
  }, [input, attempt]);

  const retry = useCallback(() => {
    setAttempt((value) => value + 1);
  }, []);

  return { ...state, retry };
}
