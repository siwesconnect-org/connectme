import { ArrowRightIcon, CheckIcon, ShieldCheckIcon } from "./Icons";

const HERO_AVATARS = ["/images/avatar-1.jpg", "/images/avatar-2.jpg", "/images/avatar-3.jpg"];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#fefefe_26%,#fbfcfe_52%,#f8fafc_68%,#f4f6fa_84%,#f2f5fa_100%)]">
      <div className="container-page grid items-center gap-14 pb-16 pt-12 lg:grid-cols-[minmax(0,1fr)_602px] lg:gap-0 lg:pb-[126px] lg:pr-[19px] lg:pt-[122px]">
        {/* Copy */}
        <div className="relative z-10 max-w-[640px]">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-[6px] text-[12.5px] font-semibold tracking-[-0.005em] text-brand shadow-[0_1px_0_rgba(15,126,83,0.04)]">
            <span className="grid size-3.5 place-items-center rounded-full bg-emerald-100">
              <span className="size-2 rounded-full bg-brand" />
            </span>
            Connect • Apply • Get Placed
          </span>

          <h1 className="mt-5 text-[42px] font-extrabold leading-[1.08] tracking-[-0.03em] text-navy sm:text-[52px] lg:mt-[22px] lg:text-[60px] lg:leading-[64px]">
            Find{" "}
            <span className="relative inline-block text-brand">
              verified
              <svg
                className="absolute -bottom-[8px] left-0 h-[12px] w-full overflow-visible text-[#1a9a6e]"
                viewBox="0 0 204 12"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path d="M2.5 8.2C42 3.6 106 1.6 150 3.4C172 4.3 190 6.2 201.5 9.2" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
              </svg>
            </span>{" "}
            SIWES placements without the guesswork.
          </h1>

          <p className="mt-5 max-w-[548px] text-[16px] leading-[28px] text-body sm:text-[17.5px] lg:mt-[22px] lg:leading-[30px]">
            Discover reviewed host organizations across Nigeria, filter open vacancies by course and location, and track
            every application from one clean platform.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-10 lg:gap-[15px]">
            <a
              href="#opportunities"
              className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[10px] bg-navy px-[25px] text-[15px] font-semibold text-white shadow-[0_14px_28px_-12px_rgba(0,33,71,0.55)] transition-colors hover:bg-navy-800"
            >
              Find a Placement
              <ArrowRightIcon className="size-[17px]" strokeWidth={2.2} />
            </a>
            <a
              href="#hosts"
              className="inline-flex h-[52px] items-center justify-center rounded-[10px] border border-navy/80 bg-white/60 px-[25px] text-[15px] font-semibold text-navy transition-colors hover:bg-white"
            >
              Register Organization
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 lg:mt-[28px]">
            <div className="flex -space-x-[12px]">
              {HERO_AVATARS.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  width={38}
                  height={38}
                  className="size-[38px] rounded-full object-cover ring-[2.5px] ring-white shadow-[0_2px_6px_rgba(0,33,71,0.14)]"
                  style={{ zIndex: index + 1 }}
                />
              ))}
            </div>
            <p className="text-[13.5px] leading-5 text-muted">
              <span className="font-bold text-navy">Free for students</span>
              <span className="mx-1.5 text-slate-400">·</span>
              Sign up with email or Google
            </p>
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[602px] lg:mx-0 lg:max-w-none">
          <div className="hero-dots pointer-events-none absolute -right-[130px] -top-[110px] hidden h-[300px] w-[220px] opacity-80 lg:block" />

          <div className="hero-visual relative z-10 w-full">
            <div className="relative aspect-[602/450] w-full overflow-hidden rounded-[20px] bg-slate-100 shadow-[0_30px_60px_-28px_rgba(0,33,71,0.35)] ring-1 ring-slate-200/80">
              <img
                src="/images/hero-students.jpg"
                alt="Two graduates smiling while reviewing an application together on a laptop"
                className="absolute inset-0 size-full object-cover"
              />
            </div>

            {/* Floating card: Application Accepted */}
            <div className="absolute left-[54.32cqw] top-[-3.99cqw] z-20 flex h-[11.63cqw] w-[48.84cqw] items-center gap-[2.16cqw] rounded-[2.33cqw] bg-white/95 px-[2.66cqw] shadow-[0_1.6cqw_3.4cqw_-0.8cqw_rgba(0,33,71,0.32)] ring-1 ring-slate-100 backdrop-blur">
              <div className="grid size-[6.48cqw] shrink-0 place-items-center rounded-[1.66cqw] border border-emerald-100 bg-emerald-50 text-brand">
                <CheckIcon className="size-[3.32cqw]" strokeWidth={2.4} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-[1.5cqw]">
                  <p className="truncate text-[2.41cqw] font-bold leading-[1.25] tracking-[-0.01em] text-navy">
                    Application Accepted
                  </p>
                </div>
                <p className="mt-[0.35cqw] truncate text-[1.91cqw] leading-[1.3] text-slate-500">
                  Kestrel Systems Hub · 6 months
                </p>
                <div className="mt-[0.95cqw] flex gap-[0.7cqw]">
                  {[0, 1, 2, 3, 4, 5].map((segment) => (
                    <span
                      key={segment}
                      className={`h-[0.62cqw] flex-1 rounded-full ${segment < 5 ? "bg-[#10b981]" : "bg-slate-200"}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating card: 6-Point Suitability Review */}
            <div className="absolute left-[-4.82cqw] top-[68.6cqw] z-20 flex h-[11.13cqw] w-[57.48cqw] items-center gap-[1.99cqw] rounded-[2.33cqw] bg-white/95 px-[2.66cqw] shadow-[0_1.6cqw_3.4cqw_-0.8cqw_rgba(0,33,71,0.32)] ring-1 ring-slate-100 backdrop-blur">
              <div className="grid size-[6.48cqw] shrink-0 place-items-center rounded-[1.66cqw] border border-slate-200 bg-slate-50 text-navy">
                <ShieldCheckIcon className="size-[3.32cqw]" strokeWidth={2} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[2.33cqw] font-bold leading-[1.25] tracking-[-0.01em] text-navy">
                  6-Point Suitability Review
                </p>
                <p className="mt-[0.35cqw] truncate text-[1.91cqw] leading-[1.3] text-slate-500">
                  Facilities · Personnel · Relevance · Supervision
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
