import type { CatalogItem } from "./types";

/** Результат разбора фразы: позиция из каталога (если нашлась), количество и остаток текста. */
export interface VoiceParseResult {
  /** Позиция каталога, если совпали ВСЕ сказанные слова. */
  item: CatalogItem | null;
  /** Похожая позиция, если совпала только часть слов (сами не выбираем — только подсказываем). */
  similar: CatalogItem | null;
  qty: number | null;
  /** Слова без числа и единиц — название для «своей позиции». */
  rest: string;
}

const UNITS: Record<string, number> = {
  ноль: 0, один: 1, одна: 1, одно: 1, два: 2, две: 2, три: 3, четыре: 4, пять: 5, шесть: 6, семь: 7, восемь: 8,
  девять: 9, десять: 10, одиннадцать: 11, двенадцать: 12, тринадцать: 13, четырнадцать: 14, пятнадцать: 15,
  шестнадцать: 16, семнадцать: 17, восемнадцать: 18, девятнадцать: 19, двадцать: 20, тридцать: 30, сорок: 40,
  пятьдесят: 50, шестьдесят: 60, семьдесят: 70, восемьдесят: 80, девяносто: 90, сто: 100, двести: 200,
  триста: 300, четыреста: 400, пятьсот: 500, шестьсот: 600, семьсот: 700, восемьсот: 800, девятьсот: 900,
  полтора: 1.5, полторы: 1.5,
};

/** Слова, которые не участвуют в поиске по каталогу. */
const NOISE = new Set([
  "м", "м2", "м²", "кв", "квадрат", "квадрата", "квадратов", "квадратных", "метр", "метра", "метров", "метры",
  "погонных", "погонный", "мп", "штук", "штука", "штуки", "шт", "точек", "точки", "точка", "литр", "литра", "литров", "л",
  "и", "на", "в", "по", "с", "для", "под", "запиши", "добавь", "это", "ещё", "еще",
]);

const LATIN: Record<string, string> = {
  a: "а", b: "б", c: "к", d: "д", e: "е", f: "ф", g: "г", h: "х", i: "и", j: "й", k: "к", l: "л", m: "м",
  n: "н", o: "о", p: "п", q: "к", r: "р", s: "с", t: "т", u: "у", v: "в", w: "в", x: "кс", y: "и", z: "з",
};

/** Нижний регистр, ё → е, латиница → кириллица (Calacatta ≈ калакатта). */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[a-z]/g, (ch) => LATIN[ch] ?? ch);
}

function words(text: string): string[] {
  return normalize(text).split(/[^0-9а-я.,²]+/).filter(Boolean);
}

/** Похожие слова: совпадает начало (окончания в русском меняются). */
function sameStem(a: string, b: string): boolean {
  if (a.length < 3 || b.length < 3) return a === b;
  const n = Math.min(5, a.length, b.length);
  return a.slice(0, n) === b.slice(0, n);
}

/** Достаёт число: «24», «24,5» или словами — «двадцать четыре». */
function extractNumber(tokens: string[]): { qty: number | null; used: Set<number> } {
  const used = new Set<number>();
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i].replace(/[.,]$/, "");
    if (/^\d+([.,]\d+)?$/.test(t)) {
      used.add(i);
      return { qty: Number(t.replace(",", ".")), used };
    }
  }
  let sum = 0;
  let found = false;
  for (let i = 0; i < tokens.length; i++) {
    const value = UNITS[tokens[i]];
    if (value !== undefined) {
      sum += value;
      found = true;
      used.add(i);
    } else if (found) {
      break;
    }
  }
  return { qty: found ? sum : null, used };
}

/** Разбирает фразу вроде «калакатта двадцать четыре квадрата». */
export function parseVoice(text: string, options: CatalogItem[]): VoiceParseResult {
  const tokens = words(text);
  const { qty, used } = extractNumber(tokens);
  const meaningful = tokens.filter((t, i) => !used.has(i) && !NOISE.has(t) && !/^\d/.test(t));

  let best: CatalogItem | null = null;
  let bestScore = 0;
  let bestMatched = 0;
  for (const option of options) {
    const nameWords = words(option.name);
    const matched = meaningful.filter((w) => nameWords.some((n) => sameStem(w, n))).length;
    let score = matched;
    // При равенстве важнее первое слово: «покраска стен» → «Покраска стен», а не «Шпаклёвка … под покраску».
    if (score > 0 && meaningful[0] && sameStem(meaningful[0], nameWords[0])) score += 0.5;
    if (score > bestScore) {
      best = option;
      bestScore = score;
      bestMatched = matched;
    }
  }

  // «укладка кафеля» не должна стать «Укладкой паркета»: выбираем позицию, только если совпали все слова.
  const exact = best !== null && bestMatched === meaningful.length;
  const rest = meaningful.join(" ");
  return { item: exact ? best : null, similar: exact ? null : best, qty: qty !== null && qty > 0 ? qty : null, rest: rest.charAt(0).toUpperCase() + rest.slice(1) };
}

/** Числа во фразе по порядку: позиция в списке слов и значение. */
function numbersIn(tokens: string[]): { index: number; value: number }[] {
  const result: { index: number; value: number }[] = [];
  let i = 0;
  while (i < tokens.length) {
    const t = tokens[i].replace(/[.,]$/, "");
    if (/^\d+([.,]\d+)?$/.test(t)) {
      result.push({ index: i, value: Number(t.replace(",", ".")) });
      i++;
      continue;
    }
    if (UNITS[tokens[i]] !== undefined) {
      const start = i;
      let sum = 0;
      while (i < tokens.length && UNITS[tokens[i]] !== undefined) sum += UNITS[tokens[i++]];
      result.push({ index: start, value: sum });
      continue;
    }
    i++;
  }
  return result;
}

const isFloorWord = (t: string) => t === "пол" || t === "пола" || t === "полу";
const isWallWord = (t: string) => t.startsWith("стен");

/** Разбирает фразу для помещения: «ванная пол двадцать два стены шестьдесят четыре». */
export function parseRoomVoice(text: string): { name: string; floor: number | null; walls: number | null } {
  const raw = text.trim().split(/\s+/);
  const tokens = raw.map((w) => normalize(w).replace(/[^0-9а-я.,]/g, ""));
  const numbers = numbersIn(tokens);

  let floor: number | null = null;
  let walls: number | null = null;
  const unassigned: number[] = [];
  for (const n of numbers) {
    let keyword: "floor" | "walls" | null = null;
    for (let k = n.index - 1; k >= 0 && k >= n.index - 3; k--) {
      if (isFloorWord(tokens[k])) { keyword = "floor"; break; }
      if (isWallWord(tokens[k])) { keyword = "walls"; break; }
    }
    if (keyword === "floor" && floor === null) floor = n.value;
    else if (keyword === "walls" && walls === null) walls = n.value;
    else unassigned.push(n.value);
  }
  // Без слов «пол»/«стены»: первое число — пол, второе — стены.
  if (floor === null && unassigned.length) floor = unassigned.shift()!;
  if (walls === null && unassigned.length) walls = unassigned.shift()!;

  const stop = tokens.findIndex((t, i) => isFloorWord(t) || isWallWord(t) || t === "площадь" || numbers.some((n) => n.index === i));
  const nameWords = raw.slice(0, stop === -1 ? raw.length : stop).join(" ").replace(/[.,]+$/, "");
  return { name: nameWords.charAt(0).toUpperCase() + nameWords.slice(1), floor, walls };
}
