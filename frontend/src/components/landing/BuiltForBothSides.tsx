import { ArrowRightIcon, BuildingIcon, CheckIcon, GraduationCapIcon, InfoIcon } from "./Icons";
import SectionLabel from "./SectionLabel";

const STUDENT_POINTS = [
  "Skip outdated lists and scattered word-of-mouth searches",
  "Inspect organization details, training areas, and slot capacity",
  "Bookmark interesting openings in Saved Opportunities",
  "Get notified whenever an application status changes",
];

const HOST_POINTS = [
  "Reach motivated 200–500 level, ND, HND, and NCE students",
  "Control intake by setting exact capacity on every vacancy",
  "Filter applicants by institution, course, status, and date applied",
  "Showcase your training facilities, equipment, and supervision",
];

function CheckItem({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-2.5 text-[13.5px] leading-[22px] text-slate-600">
      <span className="mt-[3px] grid size-4 shrink-0 place-items-center rounded-full bg-emerald-50 text-brand">
        <CheckIcon className="size-[11px]" strokeWidth={2.8} />
      </span>
      <span>{children}</span>
    </li>
  );
}

export default function BuiltForBothSides() {
  return (
    <section className="border-t border-slate-200/80 bg-white pb-14 pt-16 lg:pb-[50px] lg:pt-[104px]">
      <div className="container-page">
        {/* Section heading */}
        <div className="mx-auto max-w-[960px] text-center">
          <SectionLabel number="04" centered>
            Built for Both Sides
          </SectionLabel>
          <h2 className="mt-4 text-[31px] font-extrabold leading-[1.15] tracking-[-0.025em] text-navy sm:text-[36px] lg:mt-[17px] lg:text-[40px]">
            One platform connecting campuses and industry.
          </h2>
          <p className="mx-auto mt-3 max-w-[600px] text-[15px] leading-[1.62] text-slate-500 lg:mt-[12px] lg:text-[15.5px]">
            Designed around the real workflow of Nigerian SIWES placements —
            <br className="hidden sm:block" />
            clear, trustworthy, and straightforward.
          </p>
        </div>

        {/* Students row */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-[66px] lg:grid-cols-[655px_minmax(0,1fr)] lg:gap-x-[62px]">
          <div className="overflow-hidden rounded-[16px] bg-slate-100 shadow-[0_18px_40px_-30px_rgba(0,33,71,0.35)]">
            <img
              src="/images/students-learning.jpg"
              alt="Two students smiling while studying together with a laptop and notebook"
              className="aspect-[655/442] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef1f6] px-3 py-[7px] text-[12px] font-semibold leading-none text-navy">
              <GraduationCapIcon className="size-[14px]" strokeWidth={2} />
              For Students
            </span>

            <h3 className="mt-[17px] text-[26px] font-extrabold leading-[1.14] tracking-[-0.025em] text-navy sm:text-[31px]">
              Spend less time hunting.
              <br />
              More time learning.
            </h3>

            <p className="mt-3 max-w-[630px] text-[14.5px] leading-[1.62] text-slate-500">
              Whether you are in a university, polytechnic, or college of education, find relevant
              industrial training faster.
            </p>

            <ul className="mt-7 space-y-[15px]">
              {STUDENT_POINTS.map((point) => (
                <CheckItem key={point}>{point}</CheckItem>
              ))}
            </ul>

            <a
              href="#opportunities"
              className="mt-8 inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[10px] bg-navy px-6 text-[14.5px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(0,33,71,0.6)] transition-colors hover:bg-navy-800 lg:mt-[34px]"
            >
              Create Student Account
              <ArrowRightIcon className="size-[16px]" strokeWidth={2.2} />
            </a>
          </div>
        </div>

        {/* Host organizations card */}
        <div className="mt-10 grid grid-cols-1 gap-8 rounded-[20px] border border-slate-200/80 bg-surface p-6 shadow-[0_16px_40px_-34px_rgba(0,33,71,0.35)] sm:p-9 lg:mt-[70px] lg:grid-cols-[minmax(0,1fr)_604px] lg:items-center lg:gap-x-[64px] lg:px-[52px] lg:py-[47px]">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9fbf2] px-3 py-[7px] text-[12px] font-semibold leading-none text-brand">
              <BuildingIcon className="size-[14px]" strokeWidth={2} />
              For Host Organizations
            </span>

            <h3 className="mt-[17px] text-[26px] font-extrabold leading-[1.14] tracking-[-0.025em] text-navy sm:text-[31px]">
              Recruit ready SIWES interns with
              <br className="hidden sm:block" /> less admin.
            </h3>

            <p className="mt-3 max-w-[532px] text-[14.5px] leading-[1.62] text-slate-500">
              Receive structured applications from students studying the exact disciplines your team
              can train.
            </p>

            <ul className="mt-7 space-y-[15px]">
              {HOST_POINTS.map((point) => (
                <CheckItem key={point}>{point}</CheckItem>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-8 inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[10px] border border-navy/80 bg-white px-6 text-[14.5px] font-semibold text-navy transition-colors hover:bg-slate-50 lg:mt-[34px]"
            >
              Register Organization
              <ArrowRightIcon className="size-[16px]" strokeWidth={2.2} />
            </a>
          </div>

          <div className="overflow-hidden rounded-[16px] bg-slate-100 shadow-[0_18px_40px_-30px_rgba(0,33,71,0.35)]">
            <img
              src="/images/hosts-meeting.jpg"
              alt="A host organization team discussing internship work with students in a meeting room"
              className="aspect-[604/423] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Verification note */}
        <div className="mt-8 flex items-start gap-3 rounded-[12px] border border-slate-200/90 bg-surface px-5 py-[18px] text-[12.5px] leading-[1.62] text-slate-500 sm:px-[22px] lg:mt-[36px] lg:py-[20px] lg:text-[13px]">
          <InfoIcon className="mt-[1px] size-[17px] shrink-0 text-slate-400" strokeWidth={1.9} />
          <p>
            <span className="font-semibold text-navy">About platform verification:</span>{" "}
            &ldquo;Verified&rdquo; and &ldquo;Suitability Approved&rdquo; badges reflect SIWES
            Connect&apos;s internal review of submitted organization profiles and training details.
            Approval on this platform is{" "}
            <span className="font-semibold text-navy">not</span> official Industrial Training Fund
            (ITF) accreditation or government certification.
          </p>
        </div>
      </div>
    </section>
  );
}
