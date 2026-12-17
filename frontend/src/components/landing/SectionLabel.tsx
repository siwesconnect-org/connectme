export default function SectionLabel({
  number,
  children,
  centered = false,
}: {
  number: string;
  children: string;
  centered?: boolean;
}) {
  return (
    <div className={`flex items-center gap-2.5 ${centered ? "justify-center" : ""}`}>
      <span className="inline-grid h-[21px] min-w-[27px] place-items-center rounded-full border border-emerald-200 bg-emerald-50 px-1.5 text-[10.5px] font-bold text-brand">
        {number}
      </span>
      <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-brand">{children}</span>
    </div>
  );
}
