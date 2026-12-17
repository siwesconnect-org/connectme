import type { ReactNode } from 'react';
import { CheckCircle2, CircleAlert, Info } from 'lucide-react';

type AuthAlertProps = {
  variant?: 'error' | 'success' | 'info';
  children: ReactNode;
  className?: string;
};

const styles = {
  error: {
    box: 'border-status-error/25 bg-red-50 text-status-error',
    icon: CircleAlert,
  },
  success: {
    box: 'border-status-success/25 bg-green-50 text-status-success-dark',
    icon: CheckCircle2,
  },
  info: {
    box: 'border-status-info/20 bg-blue-50 text-status-info-dark',
    icon: Info,
  },
} as const;

export function AuthAlert({ variant = 'info', children, className = '' }: AuthAlertProps) {
  const { box, icon: Icon } = styles[variant];

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-[13px] leading-relaxed ${box} ${className}`}
    >
      <Icon aria-hidden="true" size={16} strokeWidth={1.5} className="mt-0.5 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
