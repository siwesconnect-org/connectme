import { ArrowRightIcon } from "./Icons";

const CTA_AVATARS = ["/images/avatar-1.jpg", "/images/avatar-2.jpg", "/images/avatar-3.jpg", "/images/avatar-4.jpg"];

export default function CtaBanner() {
  return (
    <section className="bg-white pb-16 pt-10 lg:pb-[95px] lg:pt-[62px]">
      <div className="container-page">
        <div className="cta-backdrop relative overflow-hidden rounded-[24px] px-6 py-12 text-center shadow-[0_34px_60px_-32px_rgba(0,33,71,0.55)] sm:px-10 lg:py-[64px]">
          <div className="cta-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,20,45,0.25)_100%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="flex -space-x-[9px]">
              {CTA_AVATARS.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover ring-2 ring-white/95 shadow-[0_4px_10px_rgba(0,15,35,0.35)]"
                  style={{ zIndex: index + 1 }}
                />
              ))}
            </div>

            <h2 className="mt-6 text-[30px] font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]">
              Ready to start your SIWES journey?
            </h2>

            <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-[1.65] text-slate-200/90 lg:text-[16.5px]">
              Create your free student account to browse verified placements, or register your organization to host
              interns.
            </p>

            <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:gap-3.5">
              <a
                href="#opportunities"
                className="inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-white px-6 text-[15px] font-semibold text-navy shadow-[0_14px_28px_-14px_rgba(0,10,25,0.6)] transition-colors hover:bg-slate-100 sm:w-auto"
              >
                Find a Placement
                <ArrowRightIcon className="size-[17px]" strokeWidth={2.2} />
              </a>
              <a
                href="#hosts"
                className="inline-flex h-[52px] w-full items-center justify-center rounded-[10px] border border-white/25 bg-white/[0.09] px-6 text-[15px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/[0.15] sm:w-auto"
              >
                Register Organization
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
