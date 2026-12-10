import Link from "next/link";

interface NotFoundStateProps {
  text: string;
  backHref: string;
  backLabel: string;
}

export function NotFoundState({ text, backHref, backLabel }: NotFoundStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <p className="text-muted">{text}</p>
      <Link href={backHref} className="min-h-11 rounded-xl border border-border-strong px-4 py-3 text-sm hover:bg-surface-hover">
        {backLabel}
      </Link>
    </div>
  );
}
