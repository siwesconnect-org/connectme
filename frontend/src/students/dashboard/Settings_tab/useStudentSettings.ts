import { useCallback, useEffect, useState } from 'react';
import { fetchStudentSettings } from '../../../services/studentSettingsApi';
import type { StudentSettingsData, StudentSettingsInput } from './types';

type SettingsState = {
  status: 'loading' | 'success' | 'error';
  data: StudentSettingsData | null;
  error: string | null;
};

const INITIAL_STATE: SettingsState = { status: 'loading', data: null, error: null };

export function useStudentSettings(input: StudentSettingsInput) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<SettingsState>(INITIAL_STATE);

  useEffect(() => {
    let cancelled = false;

    fetchStudentSettings(input)
      .then((data) => {
        if (cancelled) return;
        setState({ status: 'success', data, error: null });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message =
          error instanceof Error && error.message
            ? error.message
            : 'We could not load your settings. Please try again.';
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
