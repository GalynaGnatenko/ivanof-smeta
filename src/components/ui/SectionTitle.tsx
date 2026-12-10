interface SectionTitleProps {
  title: string;
  aside?: React.ReactNode;
}

export function SectionTitle({ title, aside }: SectionTitleProps) {
  return (
    <div className="mt-8 mb-3 flex items-center justify-between gap-3">
      <h2 className="text-base font-semibold">{title}</h2>
      {aside && <span className="text-xs text-muted">{aside}</span>}
    </div>
  );
}
