import { Link } from "../Link";

const FOOTER_COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "Home", href: "#home" },
      { label: "About Us", href: "#about" },
      { label: "FAQ", href: "#how-it-works" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Student Sign In", href: "#" },
      { label: "Student Sign Up", href: "#" },
      { label: "Organization Sign In", to: "/organization/login" },
      { label: "Organization Sign Up", to: "/organization/register" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "#contact" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy text-white">
      <div className="container-page pt-14 lg:pt-16">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[447px_302px_303px_minmax(0,1fr)] lg:gap-x-0">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3" aria-label="SIWES Connect home">
              <span className="grid size-9 place-items-center rounded-[10px] bg-[#16a36a] text-[13px] font-extrabold tracking-[-0.02em] text-white">
                SC
              </span>
              <span className="text-[19px] font-bold tracking-[-0.015em] text-white">SIWES Connect</span>
            </a>
            <p className="mt-4 text-[13.5px] font-semibold tracking-[-0.005em] text-emerald-300">
              Connect • Apply • Get Placed
            </p>
            <p className="mt-3 max-w-[360px] text-[14px] leading-[1.65] text-[#b9c9dc]">
              Helping university and polytechnic students discover, evaluate, and secure reviewed SIWES and industrial
              training placements.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-[15px] font-semibold leading-none text-white">{column.title}</h3>
              <ul className="mt-5 space-y-[13px]">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link
                        to={link.to}
                        className="text-[14.5px] leading-[1.4] text-[#b9c9dc] transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-[14.5px] leading-[1.4] text-[#b9c9dc] transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-11 border-t border-white/10 lg:mt-[62px]" />

        <div className="flex flex-col items-center justify-between gap-3 py-7 text-center text-[13px] leading-5 text-[#8fa8c6] md:flex-row md:text-left lg:pb-8 lg:pt-7">
          <p>© 2026 SIWES Connect. All rights reserved.</p>
          <p>Independent platform · Not official ITF accreditation</p>
          <p>Connect • Apply • Get Placed</p>
        </div>
      </div>
    </footer>
  );
}
