"use server";

import { getPublicCatalog } from "@/lib/public-catalog";
import { createClient } from "@/lib/supabase/server";
import { CONTACT } from "@/lib/nav";
import { emailPattern, normalizePhone, phonePattern, type CheckoutError } from "@/lib/checkout";

export interface CreateOrderInput {
  requestKey: string;
  prenom: string;
  nom: string;
  email: string;
  tel: string;
  adresse: string;
  complement: string;
  ville: string;
  cp: string;
  cadeau: boolean;
  message: string;
  cgv: boolean;
  expectedTotal: number;
  items: { slug: string; qty: number }[];
}

type CreateOrderResult =
  | { success: false; error: CheckoutError }
  | { success: true; orderNumber: string; total: number; whatsappLink: string };

export async function createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
  if (!input || typeof input !== "object" || "mode" in input || "paiement" in input ||
    input.cgv !== true || typeof input.cadeau !== "boolean" ||
    ![input.prenom, input.nom, input.tel, input.email, input.adresse, input.complement, input.cp, input.ville, input.message, input.requestKey].every((value) => typeof value === "string")) {
    return { success: false, error: "invalid" };
  }

  const prenom = input.prenom.trim();
  const nom = input.nom.trim();
  const tel = normalizePhone(input.tel);
  const email = input.email.trim();
  const ville = input.ville.trim();
  const adresse = input.adresse.trim();
  const shippingAddress = [adresse, input.complement.trim(), input.cp.trim()].filter(Boolean).join(", ");
  const fullName = `${prenom} ${nom}`;

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.requestKey) ||
    prenom.length < 2 || nom.length < 2 || fullName.length > 120 ||
    !phonePattern.test(tel) || !emailPattern.test(email) || email.length > 254 ||
    adresse.length < 6 || adresse.length > 300 || shippingAddress.length > 400 ||
    !ville || ville.length > 120 || input.message.length > 220 ||
    !Number.isFinite(input.expectedTotal) || input.expectedTotal < 0) {
    return { success: false, error: "invalid" };
  }

  if (!Array.isArray(input.items) || input.items.length < 1 || input.items.length > 20 ||
    input.items.some((item) => !item || typeof item.slug !== "string" || !item.slug ||
      item.slug.length > 200 || !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 10) ||
    new Set(input.items.map((item) => item.slug)).size !== input.items.length) {
    return { success: false, error: "cart" };
  }

  const { products } = await getPublicCatalog();
  const names = new Map(products.map((product) => [product.slug, product.name]));
  if (input.items.some(({ slug }) => !names.has(slug))) return { success: false, error: "unavailable" };

  const message = input.message.trim();
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("create_order_once", {
    p_request_key: input.requestKey,
    p_full_name: fullName,
    p_phone: tel,
    p_email: email,
    p_customer_address: adresse,
    p_customer_city: ville,
    p_payment_method: "cash_on_delivery",
    p_shipping_address: shippingAddress,
    p_order_city: ville,
    p_notes: input.cadeau ? (message ? `Cadeau · ${message}` : "Cadeau") : null,
    p_fulfillment_mode: "domicile",
    p_items: input.items.map(({ slug, qty }) => ({ slug, quantity: qty })),
    p_expected_total: input.expectedTotal,
  });

  const order = data?.[0];
  if (error || !order) {
    if (error?.message === "checkout_total_changed") return { success: false, error: "total" };
    if (error?.message === "idempotency_conflict") return { success: false, error: "changed" };
    if (error?.message === "product_unavailable" || error?.message === "insufficient_stock") {
      return { success: false, error: "unavailable" };
    }
    console.error("[createOrder] Order RPC failed", error?.code);
    return { success: false, error: "failed" };
  }

  const whatsappLink = `${CONTACT.whatsapp}?text=${encodeURIComponent(`Achraf Parfum · ${order.order_number}`)}`;
  return { success: true, orderNumber: order.order_number, total: Number(order.order_total), whatsappLink };
}
