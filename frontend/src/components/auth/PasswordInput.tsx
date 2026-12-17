import { forwardRef, useState } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { CircleAlert, Eye, EyeOff } from 'lucide-react';

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  id: string;
  label: string;
  error?: string | null;
  labelAside?: ReactNode;
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { id, label, error, labelAside, className = '', ...rest },
  ref,
) {
  const [visible, setVisible] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label htmlFor={id} className="block text-[13px] font-medium text-ink">
          {label}
        </label>
        {labelAside}
      </div>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          type={visible ? 'text' : 'password'}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`h-11 w-full rounded-lg border bg-white pl-3.5 pr-11 text-[15px] text-ink placeholder:text-ink-muted transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-page disabled:text-ink-secondary ${
            error
              ? 'border-status-error focus:border-status-error focus:ring-status-error/15'
              : 'border-inputborder focus:border-oxford focus:ring-oxford/10'
          } ${className}`}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          disabled={rest.disabled}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="absolute right-1 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-ink-muted transition-colors hover:text-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {visible ? (
            <EyeOff aria-hidden="true" size={17} strokeWidth={1.5} />
          ) : (
            <Eye aria-hidden="true" size={17} strokeWidth={1.5} />
          )}
        </button>
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs text-status-error">
          <CircleAlert aria-hidden="true" size={14} strokeWidth={1.5} className="mt-px shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
});
