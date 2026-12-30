import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';
import { CircleAlert } from 'lucide-react';

type AuthInputProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string | null;
  icon?: LucideIcon;
  prefix?: string;
};

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(function AuthInput(
  { id, label, error, icon: Icon, prefix, className = '', ...rest },
  ref,
) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        {Icon ? (
          <Icon
            aria-hidden="true"
            size={18}
            strokeWidth={1.5}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
          />
        ) : null}
        {prefix ? (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[15px] font-medium text-ink-secondary ${
              Icon ? 'left-10' : 'left-3.5'
            }`}
          >
            {prefix}
          </span>
        ) : null}
        <input
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`h-11 w-full rounded-lg border bg-white text-[15px] text-ink placeholder:text-ink-muted transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-page disabled:text-ink-secondary ${
            Icon && prefix
              ? 'pl-[5rem] pr-3.5'
              : Icon
                ? 'pl-10 pr-3.5'
                : prefix
                  ? 'pl-14 pr-3.5'
                  : 'px-3.5'
          } ${
            error
              ? 'border-status-error focus:border-status-error focus:ring-status-error/15'
              : 'border-inputborder focus:border-oxford focus:ring-oxford/10'
          } ${className}`}
          {...rest}
        />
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
