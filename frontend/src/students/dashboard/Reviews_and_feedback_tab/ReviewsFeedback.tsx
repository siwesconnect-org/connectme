import { useCallback } from 'react';
import type { OrganizationReview, ReviewStudentInput } from './types';
import { useStudentReviews } from './useStudentReviews';
import { ReviewsIntro } from './components/ReviewsIntro';
import { ReviewForm } from './components/ReviewForm';
import { SubmittedReviews } from './components/SubmittedReviews';
import { ReviewsError, ReviewsSkeleton } from './components/ReviewsStates';

type ReviewsFeedbackProps = {
  student: ReviewStudentInput;
};

export function ReviewsFeedback({ student }: ReviewsFeedbackProps) {
  const { status, eligibleOrganizations, reviews, error, retry, appendReview } =
    useStudentReviews(student.id);

  const handleWriteReview = useCallback(() => {
    const form = document.getElementById('review-form');
    const select = document.getElementById('review-organization');
    form?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (select instanceof HTMLSelectElement) {
      select.focus({ preventScroll: true });
    }
  }, []);

  const handleCreated = useCallback(
    (review: OrganizationReview) => {
      appendReview(review);
    },
    [appendReview],
  );

  return (
    <div className="space-y-5">
      <ReviewsIntro />

      {status === 'loading' && <ReviewsSkeleton />}

      {status === 'error' && (
        <ReviewsError
          message={error ?? 'Something went wrong. Please try again.'}
          onRetry={retry}
        />
      )}

      {status === 'success' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          <div className="min-w-0">
            <ReviewForm
              studentId={student.id}
              organizations={eligibleOrganizations}
              existingReviews={reviews}
              onCreated={handleCreated}
            />
          </div>
          <div className="min-w-0">
            <SubmittedReviews reviews={reviews} onWriteReview={handleWriteReview} />
          </div>
        </div>
      )}
    </div>
  );
}
