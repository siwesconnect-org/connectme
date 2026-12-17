import { useState } from "react";
import { ArrowRightIcon, CalendarIcon, MapPinIcon, UsersIcon } from "./Icons";
import SectionLabel from "./SectionLabel";

type FilterValue = "all" | "computing" | "engineering" | "lab" | "business";

const FILTERS: Array<{ label: string; value: FilterValue }> = [
  { label: "All Disciplines", value: "all" },
  { label: "Computing & Tech", value: "computing" },
  { label: "Engineering", value: "engineering" },
  { label: "Laboratory & Sciences", value: "lab" },
  { label: "Business & Admin", value: "business" },
];

type Listing = {
  id: string;
  discipline: FilterValue;
  badge: string;
  badgeTone: "green" | "navy";
  initials: string;
  initialsTone: "green" | "blue" | "slate";
  organization: string;
  title: string;
  tags: string[];
  location: string;
  duration: string;
  slots: string;
  image: string;
};

const LISTINGS: Listing[] = [
  {
    id: "software",
    discipline: "computing",
    badge: "Suitability Approved",
    badgeTone: "green",
    initials: "KH",
    initialsTone: "green",
    organization: "Kestrel Systems Hub",
    title: "Software Development Intern",
    tags: ["Computer Science", "Web & Backend"],
    location: "Benin City, Edo State",
    duration: "6 Months · Accepting applications",
    slots: "4 student slots",
    image: "/images/opp-software.jpg",
  },
  {
    id: "electrical",
    discipline: "engineering",
    badge: "Verified",
    badgeTone: "navy",
    initials: "AG",
    initialsTone: "blue",
    organization: "Apex Grid Engineering",
    title: "Electrical & Maintenance Intern",
    tags: ["Electrical Eng.", "Industrial Systems"],
    location: "Ikeja, Lagos State",
    duration: "6 Months · Accepting applications",
    slots: "6 student slots",
    image: "/images/opp-electrical.jpg",
  },
  {
    id: "lab",
    discipline: "lab",
    badge: "Suitability Approved",
    badgeTone: "green",
    initials: "VB",
    initialsTone: "slate",
    organization: "Verdant BioLabs Ltd.",
    title: "Quality Control & Lab Intern",
    tags: ["Microbiology", "Food Science"],
    location: "Wuse II, Abuja FCT",
    duration: "6 Months · Accepting applications",
    slots: "3 student slots",
    image: "/images/opp-lab.jpg",
  },
];

const INITIALS_TONES: Record<Listing["initialsTone"], string> = {
  green: "bg-emerald-50 text-brand",
  blue: "bg-[#eef5ff] text-[#2563eb]",
  slate: "bg-[#eef1f6] text-navy",
};

export default function Opportunities() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visible = filter === "all" ? LISTINGS : LISTINGS.filter((listing) => listing.discipline === filter);

  return (
    <section id="opportunities" className="bg-surface py-16 lg:py-[104px]">
      <div className="container-page">
        {/* Heading row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <SectionLabel number="03">Opportunities</SectionLabel>
            </div>
            <h2 className="mt-3.5 text-[32px] font-extrabold leading-[1.14] tracking-[-0.025em] text-navy lg:text-[42px]">
              Explore placements across disciplines
            </h2>
          </div>
          <a
            href="#opportunities"
            className="inline-flex h-[42px] w-fit shrink-0 items-center justify-center gap-2 rounded-[10px] border border-navy/80 bg-white px-5 text-[13.5px] font-semibold text-navy transition-colors hover:bg-slate-50 lg:mb-0.5"
          >
            Browse All Opportunities
            <ArrowRightIcon className="size-4" strokeWidth={2.1} />
          </a>
        </div>

        {/* Discipline filters */}
        <div className="mt-7 flex flex-wrap gap-2.5" role="tablist" aria-label="Filter opportunities by discipline">
          {FILTERS.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.value)}
                className={`inline-flex h-8 items-center justify-center rounded-full px-4 text-[12.5px] font-semibold transition-colors ${
                  active
                    ? "bg-navy text-white shadow-[0_8px_16px_-10px_rgba(0,33,71,0.6)]"
                    : "border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-navy"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Listings */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((listing) => (
            <article
              key={listing.id}
              className="flex flex-col overflow-hidden rounded-[18px] border border-slate-200/90 bg-white shadow-[0_16px_36px_-28px_rgba(0,33,71,0.35)]"
            >
              <div className="relative h-[210px] shrink-0 overflow-hidden bg-slate-100 sm:h-[233px]">
                <img
                  src={listing.image}
                  alt={`${listing.organization} workplace`}
                  className="absolute inset-0 size-full object-cover"
                  loading="lazy"
                />
                <span
                  className={`absolute right-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-[5px] text-[11.5px] font-semibold leading-none shadow-[0_4px_10px_rgba(0,33,71,0.12)] ring-1 ${
                    listing.badgeTone === "green" ? "text-brand ring-emerald-100" : "text-navy ring-slate-200"
                  }`}
                >
                  <span className={`size-1.5 rounded-full ${listing.badgeTone === "green" ? "bg-brand" : "bg-navy"}`} />
                  {listing.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3">
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-[9px] text-[12px] font-bold ${INITIALS_TONES[listing.initialsTone]}`}
                  >
                    {listing.initials}
                  </span>
                  <p className="truncate text-[13.5px] font-medium text-slate-600">{listing.organization}</p>
                </div>

                <h3 className="mt-4 text-[19px] font-bold leading-[1.3] tracking-[-0.015em] text-navy">{listing.title}</h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {listing.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[7px] border border-slate-200 bg-white px-2.5 py-[5px] text-[12px] font-medium leading-tight text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="my-4 border-t border-slate-100" />

                <ul className="space-y-1.5 text-[12.5px] leading-[1.5] text-slate-500">
                  <li className="flex items-center gap-2">
                    <MapPinIcon className="size-[15px] shrink-0 text-slate-400" strokeWidth={1.9} />
                    {listing.location}
                  </li>
                  <li className="flex items-center gap-2">
                    <CalendarIcon className="size-[15px] shrink-0 text-slate-400" strokeWidth={1.9} />
                    {listing.duration}
                  </li>
                  <li className="flex items-center gap-2">
                    <UsersIcon className="size-[15px] shrink-0 text-slate-400" strokeWidth={1.9} />
                    {listing.slots}
                  </li>
                </ul>

                <button
                  type="button"
                  className="mt-4 inline-flex h-[38px] w-full items-center justify-center gap-1.5 rounded-[10px] bg-[#eef1f6] text-[13px] font-semibold text-navy transition-colors hover:bg-slate-200/80"
                >
                  View &amp; Apply <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}

          {visible.length === 0 && (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[18px] border border-dashed border-slate-300 bg-white/70 p-10 text-center md:col-span-2 lg:col-span-3">
              <p className="text-[16px] font-semibold text-navy">No listings in this discipline yet</p>
              <p className="mt-2 max-w-[400px] text-[13.5px] leading-relaxed text-slate-500">
                Approved Business &amp; Admin placements will appear here once host organizations are reviewed.
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
