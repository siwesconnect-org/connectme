import { useCallback, useEffect, useState } from 'react';
import { fetchLogbookEntries } from '../../../services/activityLogbookApi';
import type { ActivityLogbookEntry } from './types';
import { sortEntriesNewestFirst } from './format';

type LogbookState = {
  status: 'loading' | 'success' | 'error';
  entries: ActivityLogbookEntry[];
  error: string | null;
};

const INITIAL_STATE: LogbookState = { status: 'loading', entries: [], error: null };

export function useActivityLogbook(studentId: string) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<LogbookState>(INITIAL_STATE);

  useEffect(() => {
    let cancelled = false;

    fetchLogbookEntries({ id: studentId })
      .then((entries) => {
        if (cancelled) return;
        setState({ status: 'success', entries: sortEntriesNewestFirst(entries), error: null });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message =
          error instanceof Error && error.message
            ? error.message
            : 'We could not load your logbook entries. Please try again.';
        setState({ status: 'error', entries: [], error: message });
      });

    return () => {
      cancelled = true;
    };
  }, [studentId, attempt]);

  const retry = useCallback(() => {
    setState(INITIAL_STATE);
    setAttempt((value) => value + 1);
  }, []);

  const appendEntry = useCallback((entry: ActivityLogbookEntry) => {
    setState((previous) => ({
      ...previous,
      entries: sortEntriesNewestFirst([entry, ...previous.entries]),
    }));
  }, []);

  return { ...state, retry, appendEntry };
}
