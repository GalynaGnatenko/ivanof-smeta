import type { EstimateOptions, LineItem, Project, Room } from "./types";

/** Ставка НДС в Черногории (стандартная). */
export const VAT_RATE = 0.21;

/** Варианты наценки компании, %. */
export const MARKUP_OPTIONS = [10, 15, 20, 25] as const;

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Количество к закупке/оплате с учётом запаса. */
export function billableQty(item: Pick<LineItem, "qty" | "wastePct">): number {
  return Math.round(item.qty * (1 + item.wastePct / 100) * 10) / 10;
}

/** Стоимость позиции, €. */
export function lineTotal(item: LineItem): number {
  return round2(billableQty(item) * item.price);
}

/** Стоимость позиций помещения, опционально только одного типа. */
export function roomTotal(room: Room, kind?: LineItem["kind"]): number {
  return round2(
    room.items.filter((i) => !kind || i.kind === kind).reduce((s, i) => s + lineTotal(i), 0),
  );
}

/** Себестоимость объекта, €. */
export function projectTotal(project: Project): number {
  return round2(project.rooms.reduce((s, r) => s + roomTotal(r), 0));
}

/** Общая площадь пола объекта, м². */
export function projectArea(project: Project): number {
  return round2(project.rooms.reduce((s, r) => s + r.floorArea, 0));
}

export interface EstimateLine {
  roomId: string;
  name: string;
  total: number;
}

export interface Estimate {
  /** Себестоимость. */
  cost: number;
  /** Сумма с наценкой, без НДС. */
  net: number;
  /** Сумма НДС (0, если выключен). */
  vat: number;
  /** Итого для клиента. */
  total: number;
  /** Прибыль компании (без НДС). */
  profit: number;
  /** Суммы по помещениям для клиента (с наценкой, без НДС). */
  lines: EstimateLine[];
}

/** Смета для клиента: наценка + НДС. */
export function buildEstimate(project: Project, options: EstimateOptions): Estimate {
  const k = 1 + options.markupPct / 100;
  const cost = projectTotal(project);
  const net = round2(cost * k);
  const vat = options.includeVat ? round2(net * VAT_RATE) : 0;
  return {
    cost,
    net,
    vat,
    total: round2(net + vat),
    profit: round2(net - cost),
    lines: project.rooms.map((r) => ({ roomId: r.id, name: r.name, total: round2(roomTotal(r) * k) })),
  };
}
