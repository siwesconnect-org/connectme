import { GraduationCapIcon, BuildingIcon } from "./Icons";
import SectionLabel from "./SectionLabel";

type Step = {
  number: string;
  title: string;
  description: string;
  badge: string;
};

const STUDENT_STEPS: Step[] = [
  {
    number: "01",
    title: "Create your student profile",
    description:
      "Register with email or Google, verify your email, and add your institution, department, level, and training interests.",
    badge: "Email or Google",
  },
  {
    number: "02",
    title: "Discover & apply to openings",
    description:
      "Filter reviewed organizations by discipline, industry, location, and availability. Save favourites or apply directly.",
    badge: "Filter & Save",
  },
  {
    number: "03",
    title: "Track updates & get placed",
    description:
      "Monitor your application status inside your dashboard until an organization accepts and confirms your placement.",
    badge: "Live Status",
  },
];

const ORG_STEPS: Step[] = [
  {
    number: "01",
    title: "Register & complete profile",
    description:
      "Create your account, list supported disciplines, training areas, and facilities, and upload verification details.",
    badge: "Upload Docs",
  },
  {
    number: "02",
    title: "Complete platform review",
    description:
      "Our administrators review submitted details and update your status as Verified or Suitability Approved for public listing.",
    badge: "Admin Review",
  },
  {
    number: "03",
    title: "Post vacancies & select interns",
    description:
      "Publish openings with intern capacity, filter applicants by institution and course, shortlist, and confirm placements.",
    badge: "Manage Slots",
  },
];

function StepList({ steps, tones }: { steps: Step[]; tones: Array<"navy" | "green"> }) {
  return (
    <ol className="mt-7">
      {steps.map((step, index) => (
        <li key={step.number} className={`relative grid grid-cols-[40px_minmax(0,1fr)] gap-x-[21px] ${index < steps.length - 1 ? "pb-6" : ""}`}>
          {index < steps.length - 1 && (
            <span
              aria-hidden="true"
              className={`absolute left-[19.5px] top-[44px] h-[calc(100%-28px)] w-px ${
                tones[index] === "green" || tones[index + 1] === "green" ? "bg-emerald-200/80" : "bg-slate-200"
              }`}
            />
          )}
          <span
            className={`relative z-10 grid size-10 place-items-center rounded-[11px] text-[13px] font-bold text-white shadow-[0_6px_14px_-8px_rgba(0,33,71,0.5)] ${
              tones[index] === "navy" ? "bg-navy" : "bg-brand"
            }`}
          >
            {step.number}
          </span>
          <div className="min-w-0 pt-0.5">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <h4 className="text-[15.5px] font-bold leading-snug tracking-[-0.01em] text-navy">{step.title}</h4>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-[3px] text-[10.5px] font-semibold leading-none text-slate-500">
                {step.badge}
              </span>
            </div>
            <p className="mt-1.5 text-[13.5px] leading-[1.62] text-slate-500">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 lg:py-[110px]">
      <div className="container-page">
        <div className="mx-auto max-w-[760px] text-center">
          <SectionLabel number="02" centered>
            How It Works
          </SectionLabel>
          <h2 className="mt-4 text-[31px] font-extrabold leading-[1.15] tracking-[-0.025em] text-navy sm:text-[38px] lg:text-[40px]">
            Three clear steps. Built for both sides.
          </h2>
          <p className="mx-auto mt-3.5 max-w-[470px] text-[15px] leading-[1.62] text-slate-500 lg:text-[15.5px]">
            A straightforward workflow from sign-up to a confirmed industrial training placement.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-[60px] lg:grid-cols-2">
          {/* Students */}
          <article className="rounded-[20px] border border-slate-200/90 border-t-[3px] border-t-navy bg-surface p-6 shadow-[0_12px_34px_-26px_rgba(0,33,71,0.28)] sm:p-8 lg:p-9">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef1f6] px-3 py-[6px] text-[12px] font-semibold text-navy">
                <GraduationCapIcon className="size-4" strokeWidth={2} />
                For Students
              </span>
              <span className="text-[12px] font-medium text-slate-500">3 steps</span>
            </div>

            <StepList steps={STUDENT_STEPS} tones={["navy", "navy", "green"]} />

            <div className="mt-6 border-t border-slate-200 pt-5">
              <a
                href="#opportunities"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-navy transition-colors hover:text-brand"
              >
                Get started as a student <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>

          {/* Organizations */}
          <article className="rounded-[20px] border border-slate-200/90 border-t-[3px] border-t-brand bg-white p-6 shadow-[0_12px_34px_-26px_rgba(0,33,71,0.22)] sm:p-8 lg:p-9">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-[6px] text-[12px] font-semibold text-brand">
                <BuildingIcon className="size-4" strokeWidth={2} />
                For Organizations
              </span>
              <span className="text-[12px] font-medium text-slate-500">3 steps</span>
            </div>

            <StepList steps={ORG_STEPS} tones={["green", "green", "navy"]} />

            <div className="mt-6 border-t border-slate-200 pt-5">
              <a
                href="#hosts"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                Register your organization <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
