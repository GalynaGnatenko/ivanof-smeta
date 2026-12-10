import type { Estimate } from "@/lib/calc";
import { formatDate, formatEuro } from "@/lib/format";
import type { Project } from "@/lib/types";

interface EstimateDocumentProps {
  project: Project;
  estimate: Estimate;
  byRooms: boolean;
  includeVat: boolean;
}

/** Смета на «бумаге» — то, что видит клиент. Себестоимость и прибыль здесь не показываются. */
export function EstimateDocument({ project, estimate, byRooms, includeVat }: EstimateDocumentProps) {
  return (
    <article className="flex flex-col gap-4 rounded-md bg-paper p-5 text-paper-foreground">
      <header className="flex items-start justify-between gap-3">
        <div className="flex flex-col">
          <span className="font-display text-xl font-semibold">Ivanof company</span>
          <span className="text-[11px] text-paper-muted">Ремонтно-строительные работы · Черногория</span>
        </div>
        <div className="flex flex-col text-right text-[11px] text-paper-muted">
          <span>Смета</span>
          <span>{formatDate(new Date().toISOString())}</span>
        </div>
      </header>
      <div className="h-px bg-paper-border" />
      <div className="flex flex-col">
        <span className="text-[11px] text-paper-muted">Объект</span>
        <span className="font-display text-lg font-semibold">
          {project.name}, {project.city}
        </span>
        {project.clientName && <span className="text-xs text-paper-muted">Заказчик: {project.clientName}</span>}
      </div>

      {byRooms && estimate.lines.length > 0 && (
        <ul className="flex flex-col gap-2">
          {estimate.lines.map((l) => (
            <li key={l.roomId} className="flex justify-between gap-3 border-b border-dotted border-paper-border pb-1.5 text-sm">
              <span>{l.name}</span>
              <span className="font-semibold whitespace-nowrap">{formatEuro(l.total)}</span>
            </li>
          ))}
        </ul>
      )}

      {includeVat && (
        <div className="flex flex-col gap-1 text-sm text-paper-muted">
          <div className="flex justify-between">
            <span>Без НДС</span>
            <span>{formatEuro(estimate.net)}</span>
          </div>
          <div className="flex justify-between">
            <span>НДС 21%</span>
            <span>{formatEuro(estimate.vat)}</span>
          </div>
        </div>
      )}

      <div className="flex items-end justify-between gap-3">
        <span className="text-xs text-paper-muted">Итого, под ключ{includeVat ? "" : " (без НДС)"}</span>
        <span className="font-display text-3xl font-semibold">{formatEuro(estimate.total)}</span>
      </div>
      <p className="text-[11px] text-paper-muted">Цены действительны 14 дней. Аванс 40% после подписания договора.</p>
    </article>
  );
}
