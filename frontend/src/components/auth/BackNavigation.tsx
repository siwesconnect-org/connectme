import { ArrowLeft } from 'lucide-react';
import { Link } from '../Link';

type BackNavigationProps = {
  to: string;
  label: string;
  className?: string;
};

export function BackNavigation({ to, label, className = '' }: BackNavigationProps) {
  return (
    <Link
      to={to}
      className={`inline-flex w-fit items-center gap-2 rounded-md py-1 text-sm font-medium text-ink-secondary transition-colors hover:text-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2 ${className}`}
    >
      <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
      {label}
    </Link>
  );
}
