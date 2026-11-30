import assert from "node:assert/strict";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { consentBootstrap, createGa4Controller } from "../lib/ga4.ts";

const measurementId = "G-HWMGS82VCQ";

function setup() {
  const window = { dataLayer: [] };
  runInNewContext(consentBootstrap, { window });
  const commands = window.dataLayer.map((args) => Array.from(args));
  let onLoad;
  let loads = 0;
  let reloads = 0;
  let cookieClears = 0;
  const controller = createGa4Controller({
    gtag: (...args) => commands.push(args),
    loadScript: (_id, callback) => { loads++; onLoad = callback; },
    origin: () => "https://www.achrafparfum.ma",
    clearCookies: () => { cookieClears++; },
    reload: () => { reloads++; },
  });
  return {
    commands, controller,
    load: () => onLoad?.(),
    counts: () => ({ loads, reloads, cookieClears }),
    events: () => commands.filter(([command, name]) => command === "event" && name === "page_view"),
  };
}

test("première visite : Consent Mode V2 refusé par défaut et aucun hit", () => {
  const h = setup();
  h.controller.visit("/fr");
  assert.deepEqual(h.commands.map(([command, action]) => [command, action]), [["consent", "default"]]);
  assert.equal(h.commands[0][2].analytics_storage, "denied");
  assert.equal(h.commands[0][2].ad_user_data, "denied");
  assert.equal(h.counts().loads, 0);
  assert.equal(h.events().length, 0);
});

test("acceptation : un seul script, config sans vue automatique, puis un hit", () => {
  const h = setup();
  h.controller.grant(measurementId, "/fr");
  h.controller.grant(measurementId, "/fr");
  assert.equal(h.counts().loads, 1);
  assert.equal(h.events().length, 0);
  assert.equal(h.commands.filter(([command]) => command === "config").length, 1);
  assert.equal(h.commands.find(([command]) => command === "config")[2].send_page_view, false);
  assert.equal(h.commands.find(([command, action]) => command === "consent" && action === "update")[2].analytics_storage, "granted");
  h.load();
  h.controller.visit("/fr");
  assert.equal(h.events().length, 1);
  assert.equal(h.events()[0][2].page_location, "https://www.achrafparfum.ma/fr");
});

test("refus initial : aucun script ni page_view", () => {
  const h = setup();
  h.controller.reject();
  h.controller.visit("/ar/boutique");
  assert.equal(h.counts().loads, 0);
  assert.equal(h.counts().reloads, 0);
  assert.equal(h.events().length, 0);
  assert.equal(h.commands.at(-1)[2].analytics_storage, "denied");
});

test("rechargement après accord : une vue par chargement", () => {
  for (const pathname of ["/fr", "/ar"]) {
    const h = setup();
    h.controller.grant(measurementId, pathname);
    h.load();
    assert.equal(h.events().length, 1);
    assert.equal(h.events()[0][2].page_path, pathname);
  }
});

test("retrait du consentement : arrêt des événements et effacement des cookies", () => {
  const h = setup();
  h.controller.grant(measurementId, "/fr");
  h.load();
  h.controller.reject();
  h.controller.visit("/fr/boutique");
  assert.equal(h.events().length, 1);
  assert.equal(h.counts().cookieClears, 1);
  assert.equal(h.counts().reloads, 1);
  assert.equal(h.commands.at(-1)[2].analytics_storage, "denied");
});

test("navigation accueil → boutique → produit : un événement par chemin, sans paramètres personnels", () => {
  const h = setup();
  h.controller.grant(measurementId, "/fr");
  h.load();
  h.controller.visit("/fr/boutique?q=adresse%40exemple.com");
  h.controller.visit("/fr/boutique?q=autre");
  h.controller.visit("/fr/parfum/musk-luban#avis");
  h.controller.visit("/fr/parfum/musk-luban");
  h.controller.visit("/fr/parfum/autre-parfum");
  assert.deepEqual(h.events().map(([, , data]) => data.page_path), [
    "/fr", "/fr/boutique", "/fr/parfum/[slug]", "/fr/parfum/[slug]",
  ]);
  assert.ok(h.events().every(([, , data]) => !/[?#@]/.test(data.page_location)));
});

test("un segment d'URL libre contenant un e-mail reste absent de l'événement", () => {
  const h = setup();
  h.controller.grant(measurementId, "/fr/parfum/jean%40exemple.com");
  h.load();
  assert.equal(h.events()[0][2].page_location, "https://www.achrafparfum.ma/fr/parfum/[slug]");
});

test("navigation arabe avant chargement du script : seule la page courante est envoyée", () => {
  const h = setup();
  h.controller.grant(measurementId, "/ar");
  h.controller.visit("/ar/boutique");
  h.load();
  assert.deepEqual(h.events().map(([, , data]) => data.page_path), ["/ar/boutique"]);
});
