import type { SelectHTMLAttributes } from 'react';
import { CircleAlert, ChevronDown } from 'lucide-react';

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  id: string;
  label: string;
  options: string[];
  placeholder?: string;
  error?: string | null;
};

export function SelectField({
  id,
  label,
  options,
  placeholder = 'Select an option',
  error,
  disabled,
  className = '',
  ...rest
}: SelectFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`h-11 w-full appearance-none rounded-lg border bg-white pl-3.5 pr-10 text-[15px] text-ink transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-page disabled:text-ink-secondary ${
            error
              ? 'border-status-error focus:border-status-error focus:ring-status-error/15'
              : 'border-inputborder focus:border-oxford focus:ring-oxford/10'
          } ${rest.value ? 'text-ink' : 'text-ink-muted'} ${className}`}
          {...rest}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-ink">
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          size={17}
          strokeWidth={1.5}
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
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
}
