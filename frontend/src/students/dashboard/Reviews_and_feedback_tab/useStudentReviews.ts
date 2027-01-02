import { useCallback, useEffect, useState } from 'react';
import { fetchStudentReviews } from '../../../services/studentReviewsApi';
import type { EligibleOrganization, OrganizationReview } from './types';
import { sortReviewsNewestFirst } from './format';

type ReviewsState = {
  studentId: string;
  status: 'loading' | 'success' | 'error';
  eligibleOrganizations: EligibleOrganization[];
  reviews: OrganizationReview[];
  error: string | null;
};

function initialState(studentId: string): ReviewsState {
  return {
    studentId,
    status: 'loading',
    eligibleOrganizations: [],
    reviews: [],
    error: null,
  };
}

export function useStudentReviews(studentId: string) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<ReviewsState>(() => initialState(studentId));

  useEffect(() => {
    let cancelled = false;

    fetchStudentReviews({ id: studentId })
      .then((data) => {
        if (cancelled) return;
        setState({
          studentId,
          status: 'success',
          eligibleOrganizations: data.eligibleOrganizations,
          reviews: sortReviewsNewestFirst(data.reviews),
          error: null,
        });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message =
          error instanceof Error && error.message
            ? error.message
            : 'We could not load your reviews. Please try again.';
        setState({
          studentId,
          status: 'error',
          eligibleOrganizations: [],
          reviews: [],
          error: message,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [studentId, attempt]);

  // Never show one student's reviews under another student's session.
  const current = state.studentId === studentId ? state : initialState(studentId);

  const retry = useCallback(() => {
    setState(initialState(studentId));
    setAttempt((value) => value + 1);
  }, [studentId]);

  const appendReview = useCallback(
    (review: OrganizationReview) => {
      setState((previous) => {
        // Ignore a result that belongs to a student who is no longer selected.
        // The review stays in the service store and loads again when that
        // student is selected, so the current student's state is never reset
        // to loading by a stale submission.
        if (previous.studentId !== studentId) return previous;
        return {
          ...previous,
          status: 'success',
          reviews: sortReviewsNewestFirst([review, ...previous.reviews]),
        };
      });
    },
    [studentId],
  );

  return { ...current, retry, appendReview };
}
