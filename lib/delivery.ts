export type DeliveryQuote = {
  fee: number;
  zone: "casablanca" | "hors-casablanca";
  free: boolean;
  delay: string;
};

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
