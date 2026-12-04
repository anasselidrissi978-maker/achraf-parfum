import type { Product } from "./types";

type EventName = "view_item" | "view_item_list" | "add_to_cart" | "begin_checkout" | "purchase";
type Item = { product: Product; quantity: number };
type Details = { transaction_id?: string; value?: number };

const consentKey = "achraf_analytics_consent_v1";
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/** Les produits sans tarif connu n'envoient jamais un faux prix de 0 MAD. */
export function ecommercePayload(items: Item[], details: Details = {}) {
  const priced = items.every(({ product }) => product.price > 0);
  const value = details.value ?? (priced
    ? items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0)
    : undefined);
  return {
    currency: "MAD",
    ...(value !== undefined ? { value } : {}),
    ...(details.transaction_id ? { transaction_id: details.transaction_id } : {}),
    items: items.map(({ product, quantity }) => ({
      item_id: product.slug,
      item_name: product.name,
      ...(product.brandName ? { item_brand: product.brandName } : {}),
      ...(product.price > 0 ? { price: product.price } : {}),
      quantity,
    })),
  };
}

export function trackEcommerce(event: EventName, items: Item[], details: Details = {}) {
  if (typeof window === "undefined" || !measurementId || !items.length) return false;
  try {
    if (window.localStorage.getItem(consentKey) !== "accepted") return false;
  } catch {
    return false;
  }
  if (!document.getElementById("achraf-ga4-script") || typeof window.gtag !== "function") return false;

  if (event === "purchase" && details.transaction_id) {
    const key = "achraf_ga4_purchase_" + details.transaction_id;
    try {
      if (window.sessionStorage.getItem(key)) return false;
      window.gtag("event", event, { send_to: measurementId, ...ecommercePayload(items, details) });
      window.sessionStorage.setItem(key, "1");
      return true;
    } catch {
      // Si le stockage est indisponible, ne risquez pas de compter deux fois un achat.
      return false;
    }
  }
  window.gtag("event", event, { send_to: measurementId, ...ecommercePayload(items, details) });
  return true;
}
