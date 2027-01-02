import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Star } from 'lucide-react';
import type { ReviewRating } from '../types';

type StarRatingProps = {
  label: string;
  /** `0` means no rating selected yet. */
  value: number;
  onChange: (value: ReviewRating) => void;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
};

const RATINGS: ReviewRating[] = [1, 2, 3, 4, 5];

export function StarRating({
  label,
  value,
  onChange,
  disabled = false,
  invalid = false,
  describedBy,
}: StarRatingProps) {
  const [preview, setPreview] = useState(0);
  const activeValue = preview > 0 ? preview : value;
  const tabbableStar = value >= 1 && value <= 5 ? value : 1;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, star: ReviewRating) => {
    if (disabled) return;

    let next: ReviewRating | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      next = star < 5 ? ((star + 1) as ReviewRating) : 5;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      next = star > 1 ? ((star - 1) as ReviewRating) : 1;
    } else if (event.key === 'Home') {
      next = 1;
    } else if (event.key === 'End') {
      next = 5;
    }

    if (next === null) return;
    event.preventDefault();
    onChange(next);
    const group = event.currentTarget.parentElement;
    group?.querySelector<HTMLButtonElement>(`[data-rating="${next}"]`)?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      onMouseLeave={() => setPreview(0)}
      className="inline-flex items-center gap-0.5"
    >
      {RATINGS.map((star) => {
        const filled = star <= activeValue;
        const selected = value >= 1 && star === value;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`${star} star${star === 1 ? '' : 's'}`}
            data-rating={star}
            tabIndex={star === tabbableStar ? 0 : -1}
            disabled={disabled}
            onClick={() => {
              if (!disabled) onChange(star);
            }}
            onMouseEnter={() => {
              if (!disabled) setPreview(star);
            }}
            onFocus={() => {
              if (!disabled) setPreview(star);
            }}
            onBlur={() => setPreview(0)}
            onKeyDown={(event) => handleKeyDown(event, star)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Star
              aria-hidden="true"
              size={22}
              strokeWidth={1.75}
              className={filled ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}
            />
          </button>
        );
      })}
    </div>
  );
}
