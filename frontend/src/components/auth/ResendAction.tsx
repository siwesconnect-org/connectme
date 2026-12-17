import { useCallback, useEffect, useState } from 'react';
import { LoaderCircle } from 'lucide-react';

type ResendActionProps = {
  /** Resend operation. Throw an Error with a message when the request fails. */
  onResend: () => Promise<void>;
  cooldownSeconds?: number;
  prompt?: string;
  idleLabel?: string;
  sendingLabel?: string;
  onSuccess?: () => void;
  onError?: (message: string) => void;
  className?: string;
};

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Cooldown-aware resend control. Shows a live MM:SS countdown, disables the
 * action during the cooldown, and exposes loading and error handling.
 */
export function ResendAction({
  onResend,
  cooldownSeconds = 30,
  prompt = "Didn't receive the code?",
  idleLabel = 'Resend code',
  sendingLabel = 'Sending…',
  onSuccess,
  onError,
  className = '',
}: ResendActionProps) {
  const [secondsLeft, setSecondsLeft] = useState(cooldownSeconds);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => (current <= 1 ? 0 : current - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const handleClick = useCallback(async () => {
    if (loading || secondsLeft > 0) return;
    setLoading(true);
    try {
      await onResend();
      setSecondsLeft(cooldownSeconds);
      onSuccess?.();
    } catch (error) {
      onError?.(error instanceof Error ? error.message : 'The request failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [cooldownSeconds, loading, onError, onResend, onSuccess, secondsLeft]);

  const isCoolingDown = secondsLeft > 0;

  return (
    <p
      aria-live="polite"
      className={`flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-sm text-ink-secondary ${className}`}
    >
      <span>{prompt}</span>
      <button
        type="button"
        onClick={handleClick}
        disabled={isCoolingDown || loading}
        aria-busy={loading || undefined}
        className="inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 text-sm font-semibold text-oxford underline-offset-2 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:text-ink-muted disabled:no-underline"
      >
        {loading ? (
          <>
            <LoaderCircle aria-hidden="true" size={14} strokeWidth={1.5} className="animate-spin" />
            {sendingLabel}
          </>
        ) : isCoolingDown ? (
          `${idleLabel} in ${formatTime(secondsLeft)}`
        ) : (
          idleLabel
        )}
      </button>
    </p>
  );
}
