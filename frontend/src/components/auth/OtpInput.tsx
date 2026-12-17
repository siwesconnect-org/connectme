import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react';
import type { ClipboardEvent, KeyboardEvent, ChangeEvent } from 'react';
import { CircleAlert } from 'lucide-react';

export type OtpInputHandle = {
  focusFirst: () => void;
};

type OtpInputProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: string | null;
  length?: number;
  /** Accessible name for the group of inputs. */
  label?: string;
};

/**
 * Reusable six-digit OTP control backed by one string value.
 * Handles numeric-only entry, auto-advance, backspace, arrows, paste and
 * accessible labels. It contains no verification logic.
 */
export const OtpInput = forwardRef<OtpInputHandle, OtpInputProps>(function OtpInput(
  { value, onChange, disabled = false, error, length = 6, label = 'Verification code' },
  ref,
) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const digits = value.replace(/\D/g, '').slice(0, length);

  useImperativeHandle(ref, () => ({
    focusFirst: () => inputsRef.current[0]?.focus(),
  }));

  const focusBox = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(length - 1, index));
    const input = inputsRef.current[clamped];
    input?.focus();
    input?.select();
  }, [length]);

  const setDigits = useCallback(
    (next: string, focusIndex: number) => {
      onChange(next.slice(0, length));
      focusBox(focusIndex);
    },
    [focusBox, length, onChange],
  );

  const handleChange = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value.replace(/\D/g, '');
    const before = digits.slice(0, index);
    const after = digits.slice(index + 1);

    if (raw.length === 0) {
      setDigits(before + after, index);
      return;
    }

    if (raw.length > 1) {
      // Autofill or multi-character input: fill from this box forward.
      const combined = (before + raw).slice(0, length);
      setDigits(combined + after.slice(0, Math.max(0, length - combined.length)), combined.length);
      return;
    }

    const combined = (before + raw + after).slice(0, length);
    setDigits(combined, index + 1);
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      event.preventDefault();
      if (digits[index]) {
        const next = digits.slice(0, index) + digits.slice(index + 1);
        setDigits(next, index === 0 ? 0 : index - 1);
      } else if (index > 0) {
        const next = digits.slice(0, index - 1) + digits.slice(index);
        setDigits(next, index - 1);
      }
      return;
    }

    if (event.key === 'Delete') {
      event.preventDefault();
      setDigits(digits.slice(0, index) + digits.slice(index + 1), index);
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusBox(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusBox(index + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusBox(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusBox(length - 1);
    }
  };

  const handlePaste = (index: number, event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    // A full code replaces the whole value; a partial code fills from this box.
    const start = pasted.length === length ? 0 : index;
    const combined = (digits.slice(0, start) + pasted).slice(0, length);
    setDigits(combined, Math.min(combined.length, length - 1));
  };

  const errorId = 'otp-error';

  return (
    <div
      role="group"
      aria-label={label}
      aria-describedby={error ? errorId : undefined}
      className="w-full"
    >
      <div className="grid grid-cols-6 gap-2 sm:gap-3">
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            pattern="[0-9]*"
            maxLength={length}
            aria-label={`Digit ${index + 1} of ${length}`}
            aria-invalid={error ? true : undefined}
            disabled={disabled}
            value={digits[index] ?? ''}
            onChange={(event) => handleChange(index, event)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={(event) => handlePaste(index, event)}
            onFocus={(event) => event.target.select()}
            className={`h-12 w-full min-w-0 rounded-lg border bg-white text-center text-xl font-semibold text-oxford transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-page sm:h-14 sm:text-2xl ${
              error
                ? 'border-status-error focus:border-status-error focus:ring-status-error/15'
                : 'border-inputborder focus:border-oxford focus:ring-oxford/15'
            }`}
          />
        ))}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-2 flex items-start gap-1.5 text-xs text-status-error">
          <CircleAlert aria-hidden="true" size={14} strokeWidth={1.5} className="mt-px shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
});
