import Link from "next/link";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Ссылка «назад». */
  backHref?: string;
  backLabel?: string;
  /** Элементы справа от заголовка. */
  actions?: React.ReactNode;
}

export function PageHeader({ title, subtitle, backHref, backLabel = "Назад", actions }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-2">
      {backHref && (
        <Link href={backHref} className="print-hidden -ml-2 flex min-h-11 w-fit items-center gap-1 rounded-lg px-2 text-sm text-muted hover:text-foreground">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          {backLabel}
        </Link>
      )}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="font-display text-3xl leading-tight font-medium break-words">{title}</h1>
          {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
        </div>
        {actions}
      </div>
    </div>
  );
}
