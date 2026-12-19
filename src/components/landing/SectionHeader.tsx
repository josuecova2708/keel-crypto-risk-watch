export function SectionHeader({
  id,
  index,
  label,
  title,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
}) {
  return (
    <div className="grid gap-5 border-t border-foreground pt-5 md:grid-cols-12 md:gap-8">
      <p className="label-mono md:col-span-3">
        {index} / {label}
      </p>
      <h2 id={id} className="display text-[clamp(2.25rem,5.6vw,4.75rem)] md:col-span-9">
        {title}
      </h2>
    </div>
  );
}
