import { getInitials } from './initials';

type AvatarProps = {
  name: string;
  src?: string | null;
  className?: string;
  textClassName?: string;
  rounded?: 'full' | 'xl';
};

export function Avatar({
  name,
  src,
  className = 'h-10 w-10',
  textClassName = 'text-[13px]',
  rounded = 'full',
}: AvatarProps) {
  const shape = rounded === 'full' ? 'rounded-full' : 'rounded-lg';
  if (src) {
    return <img src={src} alt={name} className={`${className} ${shape} shrink-0 object-cover`} />;
  }
  return (
    <span
      aria-hidden="true"
      className={`${className} ${shape} flex shrink-0 items-center justify-center bg-emerald/15 font-semibold text-emerald-deep ${textClassName}`}
    >
      {getInitials(name)}
    </span>
  );
}
