import { Link } from '../Link';
import { BrandLogo } from './BrandLogo';
import { OrganizationPortalBadge } from './OrganizationPortalBadge';

type InfoLink = {
  to: string;
  label: string;
};

type InfoPageProps = {
  title: string;
  description: string;
  links?: InfoLink[];
};

/** Simple Organization Portal page with links to the available auth pages. */
export function InfoPage({ title, description, links = [] }: InfoPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white font-auth text-ink">
      <header className="border-b border-divider px-5 py-5 sm:px-8">
        <BrandLogo variant="dark" size="sm" />
      </header>
      <main className="mx-auto flex w-full max-w-[512px] flex-1 flex-col justify-center px-5 py-10 sm:px-8">
        <OrganizationPortalBadge />
        <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[30px]">
          {title}
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">{description}</p>
        {links.length > 0 ? (
          <div className="mt-7 flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-divider bg-white px-5 text-[15px] font-semibold text-oxford transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
              >
                {link.label}
              </Link>
            ))}
          </div>
        ) : null}
      </main>
    </div>
  );
}
