"use server";

import { getPublicProduct } from "@/lib/public-catalog";
import { createClient } from "@/lib/supabase/server";
import { CONTACT, SITE } from "@/lib/nav";
import { PRICES_PUBLISHED } from "@/lib/pricing";

export interface CreateOrderItemInput {
  slug: string;
  qty: number;
}

export interface CreateOrderInput {
  prenom: string;
  nom: string;
  email: string;
  tel: string;
  adresse: string;
  complement: string;
  ville: string;
  cp: string;
  mode: "domicile" | "boutique";
  paiement: "livraison" | "boutique";
  cadeau: boolean;
  message: string;
  items: CreateOrderItemInput[];
}

export interface CreateOrderResult {
  success: boolean;
  orderNumber?: string;
  orderId?: string;
  whatsappLink?: string;
  error?: string;
}

const GENERIC_ERROR =
  "Impossible d'enregistrer la commande pour le moment. Merci de réessayer ou de nous contacter sur WhatsApp.";

/**
 * Crée une commande réelle en base à partir des données du formulaire et du
 * panier, via la fonction Postgres `create_order` (SECURITY DEFINER).
 *
 * L'écriture (customers → orders → order_items → order_status_history) est
 * exécutée comme une seule transaction côté base : en cas d'échec sur
 * n'importe quelle étape, tout est annulé automatiquement — jamais de
 * commande partielle. Les prix sont recalculés côté serveur depuis le
 * catalogue Supabase, jamais depuis les montants envoyés par le client.
 */
export async function createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
  const prenom = input.prenom.trim();
  const nom = input.nom.trim();
  const tel = input.tel.trim();

  if (!input.items.length) {
    return { success: false, error: "Votre panier est vide." };
  }
  if (!prenom || !nom || !tel) {
    return { success: false, error: "Informations client incomplètes." };
  }

  const resolved = await Promise.all(
    input.items.map(async (item) => ({ item, product: await getPublicProduct(item.slug) })),
  );
  const missing = resolved.find((r) => !r.product);
  if (missing) {
    return { success: false, error: `Un article de votre panier n'est plus disponible (${missing.item.slug}).` };
  }
  const lines = resolved as {
    item: CreateOrderItemInput;
    product: NonNullable<Awaited<ReturnType<typeof getPublicProduct>>>;
  }[];

  const subtotal = lines.reduce((n, l) => n + l.product.price * l.item.qty, 0);
  const deliveryFee =
    input.mode === "boutique" ? 0 : subtotal >= SITE.freeShippingFrom ? 0 : SITE.shippingFlat;
  const total = subtotal + deliveryFee;

  const shippingAddress =
    input.mode === "boutique"
      ? null
      : [input.adresse.trim(), input.complement.trim() || null, input.cp.trim() || null]
          .filter(Boolean)
          .join(", ");
  const notes = input.cadeau
    ? `Cadeau — emballage offert${input.message.trim() ? ` · « ${input.message.trim()} »` : ""}`
    : null;

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("create_order", {
    p_full_name: `${prenom} ${nom}`.trim(),
    p_phone: tel,
    p_email: input.email.trim() || null,
    p_customer_address: input.mode === "boutique" ? null : input.adresse.trim() || null,
    p_customer_city: input.mode === "boutique" ? CONTACT.city : input.ville,
    p_payment_method: input.paiement === "livraison" ? "cash_on_delivery" : "cash",
    p_shipping_address: shippingAddress,
    p_order_city: input.mode === "boutique" ? CONTACT.city : input.ville,
    p_notes: notes,
    p_subtotal: subtotal,
    p_delivery_fee: deliveryFee,
    p_total: total,
    p_items: lines.map((l) => ({
      product_id: l.product.id ?? null,
      product_name: l.product.name,
      quantity: l.item.qty,
      unit_price: l.product.price,
      total: l.product.price * l.item.qty,
    })),
  });

  if (error || !data?.[0]) {
    console.error("[createOrder] create_order RPC failed:", error);
    return { success: false, error: GENERIC_ERROR };
  }

  const { order_id: orderId, order_number: orderNumber } = data[0];

  const productLines = lines.map((l) => `• ${l.product.name} × ${l.item.qty}`).join("\n");
  const messageParts = [
    `Nouvelle commande ${orderNumber}`,
    `Client : ${prenom} ${nom}`,
    `Téléphone : ${tel}`,
    input.mode === "boutique"
      ? "Retrait en boutique"
      : `Adresse : ${shippingAddress}, ${input.ville}`,
    `Articles :\n${productLines}`,
  ];
  if (PRICES_PUBLISHED) messageParts.push(`Total : ${total} MAD`);
  const whatsappLink = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(messageParts.join("\n\n"))}`;

  return { success: true, orderNumber, orderId, whatsappLink };
}
