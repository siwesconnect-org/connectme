import { CheckIcon } from "./Icons";
import SectionLabel from "./SectionLabel";

const REVIEW_POINTS = [
  "Facilities",
  "Qualified Staff",
  "Course Relevance",
  "Practical Exposure",
  "Supervision",
  "Safe Environment",
];

const STATUS_STEPS = [
  { label: "Submitted", note: "Profile sent", state: "done" as const },
  { label: "Under Review", note: "Host reviewing", state: "done" as const },
  { label: "Shortlisted", note: "Selected", state: "done" as const },
  { label: "Accepted", note: "Offer received", state: "active" as const },
  { label: "Placement Confirmed", note: "Final step", state: "pending" as const },
];

export default function PlatformSection() {
  return (
    <section id="about" className="bg-surface py-16 lg:py-[104px]">
      <div className="container-page">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel number="01">The Platform</SectionLabel>
            <h2 className="mt-4 max-w-[680px] text-[32px] font-extrabold leading-[1.16] tracking-[-0.025em] text-navy lg:mt-[18px] lg:text-[42px]">
              Everything you need for a smoother SIWES search.
            </h2>
          </div>
          <p className="max-w-[480px] text-[15.5px] leading-[1.6] text-slate-500 lg:pb-1.5 lg:text-right">
            Practical tools built for students seeking relevant industrial training and organizations hosting capable
            interns.
          </p>
        </div>

        {/* Row 1 */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-[60px] lg:grid-cols-12">
          {/* Reviewed directory */}
          <article className="rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_-22px_rgba(0,33,71,0.25)] sm:p-7 lg:col-span-7 lg:p-[30px]">
            <span className="inline-block rounded-full bg-[#eef1f6] px-3 py-[5px] text-[10.5px] font-bold uppercase tracking-[0.09em] text-navy">
              Reviewed Directory
            </span>
            <h3 className="mt-4 text-[20px] font-bold leading-[1.3] tracking-[-0.02em] text-navy lg:mt-[18px] lg:text-[21.5px]">
              Organizations checked against clear suitability criteria
            </h3>
            <p className="mt-2.5 max-w-[600px] text-[14.5px] leading-[1.55] text-slate-500">
              Browse host companies that have submitted documentation and completed internal review — instead of chasing
              unverified leads.
            </p>

            <div className="mt-5 rounded-[14px] border border-slate-200 bg-[#f8fafc] p-4 lg:mt-6 lg:p-[18px]">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-emerald-50 text-[13px] font-bold text-brand">
                  KH
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-bold leading-tight text-navy">Kestrel Systems Hub</p>
                  <p className="mt-0.5 truncate text-[12px] text-slate-500">Benin City, Edo · Software &amp; Tech</p>
                </div>
                <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-[5px] text-[11.5px] font-semibold text-brand">
                  <span className="size-1.5 rounded-full bg-brand" />
                  Suitability Approved
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {REVIEW_POINTS.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2 rounded-[9px] border border-slate-200 bg-white px-3 py-[10px] text-[12.5px] font-semibold text-navy"
                  >
                    <CheckIcon className="size-3.5 shrink-0 text-brand" strokeWidth={2.6} />
                    {point}
                  </div>
                ))}
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                <span className="text-slate-500">Internal platform review</span>
                <span className="font-semibold text-brand">6 / 6 areas reviewed</span>
              </div>
            </div>
          </article>

          {/* Status tracking */}
          <article className="status-card-backdrop rounded-[20px] p-6 text-white shadow-[0_24px_50px_-28px_rgba(0,33,71,0.65)] ring-1 ring-navy-900/40 sm:p-7 lg:col-span-5 lg:p-[30px]">
            <span className="inline-block rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-[5px] text-[10.5px] font-bold uppercase tracking-[0.09em] text-emerald-200">
              Status Tracking
            </span>
            <h3 className="mt-4 text-[20px] font-bold leading-[1.3] tracking-[-0.02em] text-white lg:mt-[18px] lg:text-[21.5px]">
              Know where every application stands
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.55] text-slate-300/80">
              Follow every step inside your dashboard from first submission to a confirmed placement — no more
              wondering.
            </p>

            <div className="mt-5 rounded-[14px] border border-white/10 bg-white/[0.04] p-2.5 lg:mt-6 lg:p-3.5">
              <ol className="relative space-y-0.5">
                {STATUS_STEPS.map((step, index) => {
                  const isActive = step.state === "active";
                  const isPending = step.state === "pending";
                  return (
                    <li
                      key={step.label}
                      className={`relative flex items-center gap-3 rounded-[10px] px-3 py-[8px] ${
                        isActive ? "border border-teal-300/25 bg-teal-400/[0.16]" : "border border-transparent"
                      }`}
                    >
                      {index < STATUS_STEPS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className={`absolute left-[21px] top-[26px] h-[calc(100%-6px)] w-px ${
                            index < 3 ? "bg-emerald-400/60" : "bg-slate-500/40"
                          }`}
                        />
                      )}
                      <span
                        className={`relative z-10 grid size-[18px] shrink-0 place-items-center rounded-full ${
                          isPending
                            ? "border border-slate-400/60 bg-transparent"
                            : "bg-[#12b981] text-navy"
                        }`}
                      >
                        {!isPending && <CheckIcon className="size-[10px]" strokeWidth={3.2} />}
                      </span>
                      <span
                        className={`text-[13px] font-semibold ${
                          isPending ? "text-slate-400" : isActive ? "text-white" : "text-white/90"
                        }`}
                      >
                        {step.label}
                      </span>
                      <span
                        className={`ml-auto text-[11.5px] ${
                          isActive ? "font-semibold text-emerald-300" : isPending ? "text-slate-500" : "text-slate-400/80"
                        }`}
                      >
                        {step.note}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </article>
        </div>

        {/* Row 2 */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Direct apply */}
          <article className="flex min-h-[322px] flex-col rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_-22px_rgba(0,33,71,0.25)] sm:p-7 lg:p-[26px]">
            <span className="inline-block w-fit rounded-full bg-[#eef1f6] px-3 py-[5px] text-[10.5px] font-bold uppercase tracking-[0.09em] text-navy">
              Direct Apply
            </span>
            <h3 className="mt-4 text-[18.5px] font-bold leading-[1.3] tracking-[-0.02em] text-navy">
              Build your profile once, apply fast
            </h3>
            <p className="mt-2 text-[14px] leading-[1.58] text-slate-500">
              Add your institution, department, level, and training interests once — then apply directly to open
              placements.
            </p>
            <div className="mt-auto pt-5">
              <div className="flex flex-wrap gap-2">
                {["300L · CS", "Web & Backend", "Benin City"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-[7px] border border-slate-200 bg-white px-2.5 py-[5px] text-[12px] font-medium text-slate-700"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <a
                href="#opportunities"
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-[0_8px_16px_-8px_rgba(0,33,71,0.6)] transition-colors hover:bg-navy-800"
              >
                Apply online <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>

          {/* Host profiles */}
          <article className="flex min-h-[322px] flex-col rounded-[20px] border border-emerald-200/70 bg-[#f0fcf6] p-6 shadow-[0_10px_30px_-24px_rgba(15,126,83,0.3)] sm:p-7 lg:p-[26px]">
            <span className="inline-block w-fit rounded-full border border-emerald-200/80 bg-white/70 px-3 py-[5px] text-[10.5px] font-bold uppercase tracking-[0.09em] text-brand">
              Host Profiles
            </span>
            <h3 className="mt-4 text-[18.5px] font-bold leading-[1.3] tracking-[-0.02em] text-navy">
              Inspect facilities before choosing
            </h3>
            <p className="mt-2 text-[14px] leading-[1.58] text-slate-600">
              Review supported disciplines, training areas, address, equipment, and available intern capacity up
              front.
            </p>
            <div className="mt-auto pt-5">
              <dl className="space-y-2 rounded-[12px] border border-emerald-100 bg-white px-4 py-3.5 text-[12px]">
                {[
                  ["Training areas", "Web, APIs, QA"],
                  ["Duration", "6 Months"],
                  ["Saved", "Bookmarkable"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500">{label}</dt>
                    <dd className="font-semibold text-navy">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>

          {/* For hosts */}
          <article className="flex min-h-[322px] flex-col rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_-22px_rgba(0,33,71,0.25)] sm:p-7 md:col-span-2 lg:col-span-1 lg:p-[26px]">
            <span className="inline-block w-fit rounded-full bg-[#eef1f6] px-3 py-[5px] text-[10.5px] font-bold uppercase tracking-[0.09em] text-navy">
              For Hosts
            </span>
            <h3 className="mt-4 text-[18.5px] font-bold leading-[1.3] tracking-[-0.02em] text-navy">
              Simple vacancy &amp; capacity control
            </h3>
            <p className="mt-2 text-[14px] leading-[1.58] text-slate-500">
              Publish openings, set student capacity per role, filter applicants by institution and course, and confirm
              offers.
            </p>
            <div className="mt-auto pt-5">
              <div className="rounded-[12px] border border-slate-200 bg-[#f8fafc] px-4 py-3.5">
                <div className="flex items-center justify-between gap-3 text-[12px]">
                  <span className="font-semibold text-navy">Vacancy intake</span>
                  <span className="font-semibold text-brand">2 slots open</span>
                </div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-[67%] rounded-full bg-gradient-to-r from-navy to-[#10b981]" />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
