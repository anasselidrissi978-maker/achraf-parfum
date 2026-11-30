export type DeliveryQuote = {
  fee: number;
  zone: "casablanca" | "hors-casablanca";
  free: boolean;
  delay: string;
};

/** Only an explicit decant label excludes a line; size alone is never guessed. */
export function isEligibleForFreeDelivery(product: { category?: string; categoryLabel?: string; name?: string }) {
  return !/decant|décant/i.test(`${product.category ?? ""} ${product.categoryLabel ?? ""} ${product.name ?? ""}`);
}

export function eligibleItemCount(items: { product: Parameters<typeof isEligibleForFreeDelivery>[0]; qty: number }[]) {
  return items.reduce((n, item) => n + (isEligibleForFreeDelivery(item.product) ? item.qty : 0), 0);
}

const CASABLANCA = /\b(casablanca|casa|الدار البيضاء)\b/i;

export function quoteDelivery(city: string, itemCount: number): DeliveryQuote {
  const zone = CASABLANCA.test(city.trim()) ? "casablanca" : "hors-casablanca";
  const free = itemCount >= 2;
  return {
    fee: free ? 0 : zone === "casablanca" ? 20 : 35,
    zone,
    free,
    delay: zone === "casablanca" ? "le jour même" : "sous 24 heures",
  };
}
