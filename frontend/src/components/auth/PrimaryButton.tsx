import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight, LoaderCircle } from 'lucide-react';

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  loadingLabel?: string;
  children: ReactNode;
  /** Show the trailing arrow used by the registration Continue button. */
  withArrow?: boolean;
};

export function PrimaryButton({
  loading = false,
  loadingLabel = 'Please wait…',
  children,
  withArrow = true,
  disabled,
  className = '',
  ...rest
}: PrimaryButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-oxford px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#00295a] active:bg-[#001a38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-oxford/60 disabled:hover:bg-oxford/60 ${className}`}
      {...rest}
    >
      {loading ? (
        <>
          <LoaderCircle aria-hidden="true" size={17} strokeWidth={1.5} className="animate-spin" />
          <span>{loadingLabel}</span>
        </>
      ) : (
        <>
          <span>{children}</span>
          {withArrow ? <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} /> : null}
        </>
      )}
    </button>
  );
}
