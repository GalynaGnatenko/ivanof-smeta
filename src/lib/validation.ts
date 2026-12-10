/** Разбор числа из поля ввода: принимает и «8,4», и «8.4». NaN, если не число. */
export function parseNumber(value: string): number {
  const n = Number(value.replace(",", ".").replace(/\s/g, ""));
  return value.trim() === "" ? NaN : n;
}

/** Положительное число? */
export function isPositive(n: number): boolean {
  return Number.isFinite(n) && n > 0;
}
