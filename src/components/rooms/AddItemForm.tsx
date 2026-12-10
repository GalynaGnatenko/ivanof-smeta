"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TextField } from "@/components/ui/TextField";
import { billableQty, lineTotal } from "@/lib/calc";
import { CATEGORY_TITLES } from "@/lib/catalog";
import { formatEuro, formatNumber } from "@/lib/format";
import { addItem } from "@/lib/store";
import type { CatalogItem, ItemKind, Room } from "@/lib/types";
import { isPositive, parseNumber } from "@/lib/validation";
import { parseVoice } from "@/lib/voiceParse";
import { VoiceButton } from "@/components/ui/VoiceButton";

interface AddItemFormProps {
  projectId: string;
  room: Room;
  kind: ItemKind;
  catalog: CatalogItem[];
  onDone: () => void;
}

export function AddItemForm({ projectId, room, kind, catalog, onDone }: AddItemFormProps) {
  const options = catalog.filter((c) => c.kind === kind);
  const [catalogId, setCatalogId] = useState(options[0]?.id ?? "custom");
  const initial = options[0];
  const [name, setName] = useState(initial?.name ?? "");
  const [unit, setUnit] = useState(initial?.unit ?? "м²");
  const [price, setPrice] = useState(initial ? String(initial.price) : "");
  const [waste, setWaste] = useState(initial ? String(initial.wastePct) : "0");
  const [qty, setQty] = useState(formatNumber(room.floorArea));
  const [touched, setTouched] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);

  function pick(id: string) {
    setCatalogId(id);
    const c = options.find((o) => o.id === id);
    if (c) {
      setName(c.name);
      setUnit(c.unit);
      setPrice(String(c.price));
      setWaste(String(c.wastePct));
    } else {
      setName("");
    }
  }

  function applyVoice(text: string) {
    const result = parseVoice(text, options);
    if (result.item) {
      pick(result.item.id);
    } else {
      setCatalogId("custom");
      setName(result.rest || text);
      // Цену от прошлой позиции не оставляем — для своей работы её вводят сами.
      setPrice("");
      setWaste("0");
    }
    if (result.qty !== null) setQty(formatNumber(result.qty));
    const found = result.item
      ? `нашла «${result.item.name}»`
      : `в каталоге нет — записала как свою позицию, впишите цену${result.similar ? ` (похожее в каталоге: «${result.similar.name}»)` : ""}`;
    setHeard(`Услышала: «${text}» — ${found}${result.qty !== null ? `, ${formatNumber(result.qty)}` : ""}. Проверьте поля.`);
  }

  const parsed = { qty: parseNumber(qty), price: parseNumber(price), waste: waste.trim() === "" ? 0 : parseNumber(waste) };
  const errors = {
    name: name.trim() === "",
    unit: unit.trim() === "",
    qty: !isPositive(parsed.qty),
    price: !(Number.isFinite(parsed.price) && parsed.price >= 0),
    waste: !(Number.isFinite(parsed.waste) && parsed.waste >= 0 && parsed.waste <= 100),
  };
  const valid = !Object.values(errors).some(Boolean);
  const preview = valid
    ? { kind, name, unit, qty: parsed.qty, price: parsed.price, wastePct: parsed.waste, id: "preview" }
    : null;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (!valid) return;
    addItem(projectId, room.id, { kind, name: name.trim(), unit: unit.trim(), qty: parsed.qty, price: parsed.price, wastePct: parsed.waste });
    onDone();
  }

  const show = (key: keyof typeof errors) => touched && errors[key];

  return (
    <Card className="p-4">
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <h2 className="text-base font-semibold">{kind === "work" ? "Новая работа" : "Новый материал"}</h2>

        <VoiceButton onText={applyVoice} example="Например: «калакатта двадцать четыре» или «стяжка 18»" />
        {heard && (
          <p role="status" className="rounded-xl bg-accent-soft px-3 py-2 text-sm">
            {heard}
          </p>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="catalog-item" className="text-xs text-muted">
            Из каталога
          </label>
          <select
            id="catalog-item"
            value={catalogId}
            onChange={(e) => pick(e.target.value)}
            className="min-h-11 rounded-xl border border-border bg-background px-3 text-base text-foreground outline-none focus:border-accent"
          >
            {Object.entries(CATEGORY_TITLES).map(([cat, title]) => {
              const group = options.filter((o) => o.category === cat);
              if (group.length === 0) return null;
              return (
                <optgroup key={cat} label={title}>
                  {group.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name} — {formatEuro(o.price)}/{o.unit}
                    </option>
                  ))}
                </optgroup>
              );
            })}
            <option value="custom">Своя позиция…</option>
          </select>
        </div>

        {catalogId === "custom" && (
          <TextField label="Название" name="itemName" value={name} onChange={(e) => setName(e.target.value)} error={show("name")} hint={show("name") ? "Введите название" : undefined} />
        )}

        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-[1fr_88px] gap-3">
            <TextField label="Количество" name="qty" inputMode="decimal" value={qty} onChange={(e) => setQty(e.target.value)} error={show("qty")} hint={show("qty") ? "Число больше 0" : undefined} />
            <TextField label="Ед." name="unit" value={unit} onChange={(e) => setUnit(e.target.value)} error={show("unit")} />
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" className="flex-1 text-xs" onClick={() => setQty(formatNumber(room.floorArea))}>
              = пол {formatNumber(room.floorArea)}
            </Button>
            <Button variant="secondary" className="flex-1 text-xs" onClick={() => setQty(formatNumber(room.wallArea))}>
              = стены {formatNumber(room.wallArea)}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <TextField label="Цена за ед., €" name="price" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} error={show("price")} hint={show("price") ? "Введите цену" : undefined} />
          <TextField label="Запас, %" name="waste" inputMode="decimal" value={waste} onChange={(e) => setWaste(e.target.value)} error={show("waste")} hint={show("waste") ? "От 0 до 100" : undefined} />
        </div>

        {preview && (
          <div className="flex items-end justify-between rounded-xl bg-accent-soft px-4 py-3">
            <span className="text-xs text-muted">
              К оплате: {formatNumber(billableQty(preview))} {unit}
            </span>
            <span className="font-display text-xl font-semibold">{formatEuro(lineTotal(preview))}</span>
          </div>
        )}

        <div className="flex gap-2">
          <Button variant="secondary" onClick={onDone}>
            Отмена
          </Button>
          <Button type="submit" className="flex-1">
            Добавить в «{room.name}»
          </Button>
        </div>
      </form>
    </Card>
  );
}
