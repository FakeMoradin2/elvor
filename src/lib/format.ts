import { SIZES } from "@/lib/constants";

const priceFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  minimumFractionDigits: 2,
});

export function formatPrice(value: number) {
  return priceFormatter.format(value);
}

export function formatSizes(sizes: string[]) {
  const ordered = SIZES.filter((size) => sizes.includes(size));
  return ordered.length > 0 ? ordered.join(" · ") : "—";
}
