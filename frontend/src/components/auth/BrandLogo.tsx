import { Link } from '../Link';

type BrandLogoProps = {
  /** Dark variant sits on the Oxford Blue panel; light variant sits on white. */
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
};

export function BrandLogo({ variant = 'light', size = 'md', className = '' }: BrandLogoProps) {
  const box = size === 'sm' ? 'h-8 w-8 rounded-lg text-xs' : 'h-9 w-9 rounded-[10px] text-[13px]';
  const label = size === 'sm' ? 'text-[17px]' : 'text-[17px]';
  const textColor = variant === 'light' ? 'text-white' : 'text-oxford';

  return (
    <Link
      to="/organization/forgot-password"
      aria-label="SIWES Connect — Organization Portal"
      className={`inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 focus-visible:ring-offset-oxford ${className}`}
    >
      <span
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center bg-emerald font-bold tracking-tight text-white ${box}`}
      >
        SC
      </span>
      <span className={`font-semibold leading-none tracking-[-0.01em] ${textColor} ${label}`}>
        SIWES Connect
      </span>
    </Link>
  );
}
