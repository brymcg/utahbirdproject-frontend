export function SectionHeader({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="pt-12 pb-6">
      <div className="font-mono text-[11px] tracking-[0.12em] text-amber uppercase mb-3">
        {label}
      </div>
      <h2
        className="font-serif text-[32px] font-normal text-text leading-tight"
        dangerouslySetInnerHTML={{ __html: title }}
      />
    </div>
  );
}
