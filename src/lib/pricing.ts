import { City, Package } from "@/types";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** ₹18,999 (Indian digit grouping: ₹1,00,000). */
export function formatINR(value: number) {
  return `₹${inr.format(value)}`;
}

export function formatRange([min, max]: [number, number]) {
  return `${formatINR(min)} – ${formatINR(max)}`;
}

/** City-adjusted price range for a package, or null when it is quoted after a survey. */
export function priceFor(pkg: Package, city?: City): [number, number] | null {
  if (!pkg.basePrice) return null;
  const delta = city?.priceDelta ?? 0;
  return [pkg.basePrice[0] + delta, pkg.basePrice[1] + delta];
}

export function priceLabel(pkg: Package, city?: City) {
  const range = priceFor(pkg, city);
  return range ? `${formatRange(range)} + GST` : "Quote after free survey";
}
