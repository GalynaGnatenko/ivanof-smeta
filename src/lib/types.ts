/** Тип позиции сметы. */
export type ItemKind = "work" | "material";

/** Категория каталога. */
export type CatalogCategory = "stone" | "floor" | "walls" | "ceiling" | "light" | "engineering";

/** Позиция каталога (справочник цен). */
export interface CatalogItem {
  id: string;
  kind: ItemKind;
  category: CatalogCategory;
  name: string;
  unit: string;
  /** Цена за единицу, €. */
  price: number;
  /** Запас на подрезку, % (для материалов). */
  wastePct: number;
}

/** Позиция сметы в помещении. */
export interface LineItem {
  id: string;
  kind: ItemKind;
  name: string;
  unit: string;
  /** Количество по замеру/плану. */
  qty: number;
  /** Цена за единицу, €. */
  price: number;
  /** Запас на подрезку, %. Для работ — 0. */
  wastePct: number;
}

/** Помещение. */
export interface Room {
  id: string;
  name: string;
  /** Площадь пола, м². */
  floorArea: number;
  /** Площадь стен, м². */
  wallArea: number;
  items: LineItem[];
}

/** Объект (проект). */
export interface Project {
  id: string;
  name: string;
  city: string;
  clientName: string;
  createdAt: string;
  rooms: Room[];
}

/** Настройки сметы для клиента. */
export interface EstimateOptions {
  /** Наценка компании, %. */
  markupPct: number;
  /** Включать НДС. */
  includeVat: boolean;
}
