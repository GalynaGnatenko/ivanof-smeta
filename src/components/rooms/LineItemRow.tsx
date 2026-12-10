import { billableQty, lineTotal } from "@/lib/calc";
import { formatEuro, formatNumber } from "@/lib/format";
import type { LineItem } from "@/lib/types";

interface LineItemRowProps {
  item: LineItem;
  onDelete: () => void;
}

export function LineItemRow({ item, onDelete }: LineItemRowProps) {
  const qty = billableQty(item);
  return (
    <div className="flex items-start gap-2 rounded-2xl border border-border bg-surface py-3 pr-1 pl-4">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex justify-between gap-3">
          <span className="text-sm leading-snug font-medium break-words">{item.name}</span>
          <span className="text-sm font-semibold whitespace-nowrap">{formatEuro(lineTotal(item))}</span>
        </div>
        <span className="text-xs text-muted">
          {formatNumber(qty)} {item.unit} × {formatEuro(item.price)}
          {item.wastePct > 0 && ` · ${formatNumber(item.qty)} + ${item.wastePct}% запас`}
        </span>
      </div>
      <button
        type="button"
        onClick={onDelete}
        aria-label={`Удалить: ${item.name}`}
        className="flex size-11 shrink-0 items-center justify-center rounded-xl text-muted hover:bg-surface-hover hover:text-danger"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
        </svg>
      </button>
    </div>
  );
}
