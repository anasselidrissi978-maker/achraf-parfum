import assert from "node:assert/strict";
import test from "node:test";

process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-TEST";
const { ecommercePayload, trackEcommerce } = await import("../lib/ecommerce.ts");

const priced = { slug: "ibraq-test", name: "IBRAQ Test", brandName: "IBRAQ", price: 350 };
const unpriced = { slug: "autre-test", name: "Autre Test", brandName: "Gulf Orchid", price: 0 };

test("les montants inconnus ne deviennent pas des prix à zéro dans GA4", () => {
  const payload = ecommercePayload([
    { product: priced, quantity: 2 },
    { product: unpriced, quantity: 1 },
  ]);
  assert.equal(payload.currency, "MAD");
  assert.equal("value" in payload, false);
  assert.equal(payload.items[0].price, 350);
  assert.equal("price" in payload.items[1], false);
});

test("aucun événement ecommerce sans consentement ; achat unique après accord", () => {
  const sent = [];
  const session = new Map();
  let consent = "rejected";
  globalThis.window = {
    localStorage: { getItem: () => consent },
    sessionStorage: {
      getItem: (key) => session.get(key) ?? null,
      setItem: (key, value) => session.set(key, value),
    },
    gtag: (...args) => sent.push(args),
  };
  globalThis.document = { getElementById: () => ({}) };
  const items = [{ product: priced, quantity: 1 }];
  assert.equal(trackEcommerce("purchase", items, { transaction_id: "ORDER-1", value: 370 }), false);
  assert.equal(sent.length, 0);
  consent = "accepted";
  assert.equal(trackEcommerce("purchase", items, { transaction_id: "ORDER-1", value: 370 }), true);
  assert.equal(trackEcommerce("purchase", items, { transaction_id: "ORDER-1", value: 370 }), false);
  assert.equal(sent.length, 1);
  assert.equal(sent[0][2].currency, "MAD");
  assert.equal(sent[0][2].value, 370);
  assert.equal(sent[0][2].transaction_id, "ORDER-1");
});
