import type { CatalogCategory, CatalogItem } from "./types";

export const CATEGORY_TITLES: Record<CatalogCategory, string> = {
  stone: "Камень",
  floor: "Пол",
  walls: "Стены",
  ceiling: "Потолок",
  light: "Свет",
  engineering: "Инженерия",
};

/** Каталог по умолчанию. Цены — примерные, компания меняет их под себя. */
export const DEFAULT_CATALOG: CatalogItem[] = [
  { id: "m-calacatta", kind: "material", category: "stone", name: "Мрамор Calacatta, слэб 20 мм", unit: "м²", price: 950, wastePct: 15 },
  { id: "m-onyx", kind: "material", category: "stone", name: "Оникс медовый, 18 мм", unit: "м²", price: 1350, wastePct: 18 },
  { id: "m-limestone", kind: "material", category: "stone", name: "Известняк местный, 30 мм", unit: "м²", price: 180, wastePct: 10 },
  { id: "w-stone", kind: "work", category: "stone", name: "Облицовка камнем", unit: "м²", price: 160, wastePct: 0 },
  { id: "m-parquet", kind: "material", category: "floor", name: "Паркет дуб ёлочка, массив", unit: "м²", price: 140, wastePct: 8 },
  { id: "m-porcelain", kind: "material", category: "floor", name: "Керамогранит 120×280", unit: "м²", price: 120, wastePct: 10 },
  { id: "w-parquet", kind: "work", category: "floor", name: "Укладка паркета ёлочкой", unit: "м²", price: 38, wastePct: 0 },
  { id: "w-screed", kind: "work", category: "floor", name: "Стяжка пола", unit: "м²", price: 22, wastePct: 0 },
  { id: "w-waterproof", kind: "work", category: "floor", name: "Гидроизоляция", unit: "м²", price: 28, wastePct: 0 },
  { id: "w-putty", kind: "work", category: "walls", name: "Шпаклёвка стен под покраску, Q4", unit: "м²", price: 18, wastePct: 0 },
  { id: "w-paint", kind: "work", category: "walls", name: "Покраска стен, 2 слоя", unit: "м²", price: 12, wastePct: 0 },
  { id: "m-venetian", kind: "material", category: "walls", name: "Венецианская штукатурка", unit: "м²", price: 65, wastePct: 5 },
  { id: "m-microcement", kind: "material", category: "walls", name: "Микроцемент", unit: "м²", price: 85, wastePct: 5 },
  { id: "m-paint", kind: "material", category: "walls", name: "Краска интерьерная премиум", unit: "л", price: 45, wastePct: 0 },
  { id: "w-shadow-ceiling", kind: "work", category: "ceiling", name: "Потолок с теневым профилем", unit: "м²", price: 55, wastePct: 0 },
  { id: "m-led", kind: "material", category: "light", name: "LED-профиль с рассеивателем", unit: "м.п.", price: 85, wastePct: 5 },
  { id: "w-electric", kind: "work", category: "engineering", name: "Электромонтаж, точка", unit: "шт.", price: 45, wastePct: 0 },
  { id: "w-plumbing", kind: "work", category: "engineering", name: "Сантехника, точка", unit: "шт.", price: 90, wastePct: 0 },
];
