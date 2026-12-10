"use client";

import { useState } from "react";
import { formatEuro } from "@/lib/format";
import { setCatalogPrice } from "@/lib/store";
import type { CatalogItem } from "@/lib/types";
import { parseNumber } from "@/lib/validation";

interface CatalogRowProps {
  item: CatalogItem;
}

export function CatalogRow({ item }: CatalogRowProps) {
  const [value, setValue] = useState(String(item.price));
  const [editing, setEditing] = useState(false);
  const inputId = `price-${item.id}`;

  function save() {
    const n = parseNumber(value);
    if (Number.isFinite(n) && n >= 0) setCatalogPrice(item.id, n);
    else setValue(String(item.price));
    setEditing(false);
  }

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface py-2 pr-2 pl-4">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-sm font-medium break-words">{item.name}</span>
        <span className="text-xs text-muted">
          {item.kind === "work" ? "Работа" : "Материал"}
          {item.wastePct > 0 && ` · запас ${item.wastePct}%`}
        </span>
      </div>
      {editing ? (
        <div className="flex items-center gap-1">
          <label htmlFor={inputId} className="sr-only">
            Цена за {item.unit}, €
          </label>
          <input
            id={inputId}
            inputMode="decimal"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => e.key === "Enter" && save()}
            autoFocus
            className="min-h-11 w-24 rounded-xl border border-accent bg-background px-3 text-right text-base text-foreground outline-none"
          />
          <span className="text-xs text-muted">/{item.unit}</span>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setValue(String(item.price));
            setEditing(true);
          }}
          className="min-h-11 rounded-xl px-3 text-sm font-semibold whitespace-nowrap hover:bg-surface-hover"
        >
          {formatEuro(item.price)}/{item.unit}
        </button>
      )}
    </div>
  );
}
