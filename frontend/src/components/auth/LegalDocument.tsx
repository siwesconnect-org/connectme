import { Link } from '../Link';
import { BackNavigation } from './BackNavigation';
import { BrandLogo } from './BrandLogo';
import { OrganizationPortalBadge } from './OrganizationPortalBadge';

export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalDocumentData = {
  title: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
};

type LegalDocumentProps = {
  document: LegalDocumentData;
  backTo: string;
  backLabel: string;
  otherDocument: {
    to: string;
    label: string;
  };
};

/**
 * Shared reader for Organization Portal legal pages (Terms and Privacy Policy).
 * Reads as a clean document with a section index and a contact footer.
 */
export function LegalDocument({
  document,
  backTo,
  backLabel,
  otherDocument,
}: LegalDocumentProps) {
  const { title, intro, lastUpdated, sections } = document;

  return (
    <div className="flex min-h-screen flex-col bg-white font-auth text-ink">
      <header className="border-b border-divider">
        <div className="mx-auto flex w-full max-w-[840px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <BrandLogo variant="dark" size="sm" />
          <Link
            to={otherDocument.to}
            className="rounded-sm text-sm font-medium text-ink-secondary transition-colors hover:text-oxford focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
          >
            {otherDocument.label}
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[760px] flex-1 px-5 py-7 sm:px-8 sm:py-10">
        <BackNavigation to={backTo} label={backLabel} />

        <OrganizationPortalBadge className="mt-5" />

        <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-oxford sm:text-[32px]">
          {title}
        </h1>
        <p className="mt-2 text-sm text-ink-secondary">
          Last updated: <time dateTime="2026-12-17">{lastUpdated}</time>
        </p>
        <p className="mt-5 text-[15px] leading-relaxed text-ink-secondary">{intro}</p>

        <nav
          aria-label="On this page"
          className="mt-7 rounded-xl border border-divider bg-page p-4 sm:p-5"
        >
          <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            On this page
          </h2>
          <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {sections.map((section, index) => (
              <li key={section.id} className="text-sm leading-relaxed">
                <a
                  href={`#${section.id}`}
                  className="rounded-sm text-ink-secondary underline-offset-2 transition-colors hover:text-oxford hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
                >
                  <span className="mr-1.5 tabular-nums text-ink-muted">{index + 1}.</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-2">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="mt-8 scroll-mt-6"
            >
              <h2
                id={`${section.id}-heading`}
                className="text-[19px] font-semibold leading-snug tracking-tight text-oxford"
              >
                <span className="mr-2 tabular-nums text-ink-muted">{index + 1}.</span>
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 text-[15px] leading-relaxed text-ink-secondary"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-secondary marker:text-ink-muted">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="pl-1">
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </main>

      <footer className="border-t border-divider">
        <div className="mx-auto flex w-full max-w-[840px] flex-col gap-2 px-5 py-5 text-sm text-ink-secondary sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 SIWES Connect · Organization Portal</p>
          <p>
            Questions?{' '}
            <a
              href="mailto:siwesconnect@gmail.com"
              className="rounded-sm font-medium text-oxford underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxford/40 focus-visible:ring-offset-2"
            >
              siwesconnect@gmail.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
