import { useCallback, useEffect, useState } from 'react';
import { fetchStudentOverview } from '../../../services/studentOverviewApi';
import type { StudentOverviewData, StoredStudentProfileInput } from './types';

type OverviewState = {
  status: 'loading' | 'success' | 'error';
  data: StudentOverviewData | null;
  error: string | null;
};

const INITIAL_STATE: OverviewState = { status: 'loading', data: null, error: null };

export function useStudentOverview(input: StoredStudentProfileInput) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<OverviewState>(INITIAL_STATE);

  useEffect(() => {
    let cancelled = false;

    fetchStudentOverview(input)
      .then((data) => {
        if (cancelled) return;
        setState({ status: 'success', data, error: null });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message =
          error instanceof Error && error.message
            ? error.message
            : 'We could not load your dashboard. Please try again.';
        setState({ status: 'error', data: null, error: message });
      });

    return () => {
      cancelled = true;
    };
  }, [input, attempt]);

  const retry = useCallback(() => {
    setState(INITIAL_STATE);
    setAttempt((value) => value + 1);
  }, []);

  return { ...state, retry };
}
