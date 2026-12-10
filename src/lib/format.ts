const euro = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });

/** € 12 345 */
export function formatEuro(value: number): string {
  return `€ ${euro.format(Math.round(value))}`;
}

/** 9,7 */
export function formatNumber(value: number): string {
  return decimal.format(value);
}

/** 10.12.2026 */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ru-RU");
}
