import { useState } from "react";
import { Link } from "../Link";
import { CloseIcon, MenuIcon } from "./Icons";

const NAV_LINKS = [
  { label: "Home", href: "#home", active: true },
  { label: "About Us", href: "#about", active: false },
  { label: "FAQ", href: "#how-it-works", active: false },
  { label: "Contact", href: "#contact", active: false },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="container-page relative flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="SIWES Connect home">
          <span className="grid size-9 place-items-center rounded-[10px] bg-navy text-[13px] font-extrabold tracking-[-0.02em] text-white shadow-[0_4px_12px_rgba(0,33,71,0.22)]">
            SC
          </span>
          <span className="text-[19px] font-bold tracking-[-0.015em] text-navy">SIWES Connect</span>
        </a>

        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-11 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={
                link.active
                  ? "relative py-1 text-[15px] font-bold text-navy after:absolute after:-bottom-0.5 after:left-0 after:h-[2.5px] after:w-full after:rounded-full after:bg-navy"
                  : "py-1 text-[15px] font-medium text-slate-500 transition-colors hover:text-navy"
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-7 md:flex">
          <Link
            to="/student/login"
            className="text-[14.5px] font-semibold text-navy transition-colors hover:text-brand"
          >
            Sign In
          </Link>
          <Link
            to="/student/register"
            className="inline-flex h-[41px] items-center justify-center rounded-[10px] bg-navy px-5 text-[14.5px] font-semibold text-white shadow-[0_8px_18px_-6px_rgba(0,33,71,0.45)] transition-colors hover:bg-navy-800"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg border border-slate-200 text-navy md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={
                  link.active
                    ? "rounded-lg bg-surface px-3 py-2.5 text-[15px] font-bold text-navy"
                    : "rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-600 hover:bg-surface"
                }
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-slate-100 pt-3">
              <Link
                to="/student/login"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-lg border border-slate-300 text-sm font-semibold text-navy"
              >
                Sign In
              </Link>
              <Link
                to="/student/register"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-lg bg-navy text-sm font-semibold text-white"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
