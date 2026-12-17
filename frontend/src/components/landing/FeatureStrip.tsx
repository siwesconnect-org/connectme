import { BellIcon, GraduationCapIcon, ShieldCheckIcon, SlidersIcon } from "./Icons";

const FEATURES = [
  {
    title: "Reviewed Listings",
    subtitle: "Checked before going live",
    icon: ShieldCheckIcon,
    tone: "slate" as const,
  },
  {
    title: "Filter by Discipline",
    subtitle: "Course, city & industry",
    icon: SlidersIcon,
    tone: "green" as const,
  },
  {
    title: "Live Status Tracking",
    subtitle: "Submitted to Confirmed",
    icon: BellIcon,
    tone: "slate" as const,
  },
  {
    title: "Free for Students",
    subtitle: "Universities & polytechnics",
    icon: GraduationCapIcon,
    tone: "green" as const,
  },
];

export default function FeatureStrip() {
  return (
    <section aria-label="Platform highlights" className="border-b border-slate-200/80 bg-white">
      <div className="container-page grid grid-cols-1 gap-y-6 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0 lg:py-0">
        {FEATURES.map((feature, index) => {
          const FeatureIcon = feature.icon;
          return (
            <div
              key={feature.title}
              className={`flex items-center gap-3.5 lg:py-11 ${
                index > 0 ? "lg:border-l lg:border-slate-200 lg:pl-7" : ""
              } ${index < FEATURES.length - 1 ? "lg:pr-4" : ""}`}
            >
              <span
                className={`grid size-11 shrink-0 place-items-center rounded-[12px] ${
                  feature.tone === "slate" ? "bg-[#eef1f5] text-navy" : "bg-emerald-50 text-brand"
                }`}
              >
                <FeatureIcon className="size-[21px]" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-bold leading-[1.3] tracking-[-0.01em] text-navy">{feature.title}</p>
                <p className="mt-0.5 text-[13px] leading-[1.4] text-slate-500">{feature.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
