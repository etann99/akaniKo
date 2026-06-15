import type { Transaction } from "@/data/listings";
import { t } from "@/lib/i18n";

const fmt = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

export function formatPrice(price: number, transaction: Transaction) {
  const base = `${fmt.format(price)} ${t.unit_ariary_short}`;
  return transaction === "location" ? `${base} ${t.unit_per_month}` : base;
}

export function formatPriceShort(price: number) {
  if (price >= 1_000_000_000) {
    const v = price / 1_000_000_000;
    return `${v.toFixed(v < 10 ? 1 : 0).replace(".", ",")} ${t.unit_billion}`;
  }
  if (price >= 1_000_000) {
    return `${Math.round(price / 1_000_000)} ${t.unit_million}`;
  }
  if (price >= 1_000) return `${Math.round(price / 1_000)} ${t.unit_thousand}`;
  return `${price} ${t.unit_ariary_short}`;
}

export function formatLandSurface(surface: number, unit: "m2" | "ha" = "m2") {
  if (unit === "ha") {
    return `${surface.toString().replace(".", ",")} ${t.unit_hectare}`;
  }
  return `${fmt.format(surface)} ${t.unit_sqm}`;
}
