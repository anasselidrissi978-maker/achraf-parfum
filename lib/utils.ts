import clsx, { type ClassValue } from "clsx";
import type { Locale } from "./locale";
import { GENDER_LABELS, normalizeGender } from "./perfume";
import { PRICES_PUBLISHED, priceOnRequestLabel, pricePendingLabel } from "./pricing";

export const cx = (...inputs: ClassValue[]) => clsx(inputs);

const dirhams = new Intl.NumberFormat("fr-MA", {
  style: "currency",
  currency: "MAD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Montant brut, sans garde-fou — calculs internes et libellés techniques. */
export const formatAmount = (n: number) =>
  dirhams.format(n).replace(/ /g, " ");

/**
 * Affichage d'un prix.
 *
 * Tant que les tarifs ne sont pas publiés (voir `lib/pricing`), aucun montant
 * n'est rendu : c'est le point de passage unique qui garantit qu'aucun prix
 * provisoire n'apparaît nulle part sur le site. Les composants qui connaissent
 * la locale utilisent `<Price>` (`components/ui/Price`) pour un libellé traduit.
 */
const arabicDirhams = new Intl.NumberFormat("ar-MA", {
  style: "currency",
  currency: "MAD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export const formatPrice = (n: number, locale: Locale = "fr") =>
  PRICES_PUBLISHED ? (locale === "ar" ? arabicDirhams.format(n) : formatAmount(n)) : pricePendingLabel[locale];

/** Prix unitaire d'un produit : « Prix sur demande » s'il n'est pas renseigné. */
export const formatProductPrice = (n: number, locale: Locale = "fr") =>
  n > 0 ? formatPrice(n, locale) : PRICES_PUBLISHED ? priceOnRequestLabel[locale] : pricePendingLabel[locale];

export const formatNumber = (n: number) =>
  new Intl.NumberFormat("fr-MA").format(n);

export const formatDate = (iso: string, locale: Locale = "fr") =>
  new Intl.DateTimeFormat(locale === "ar" ? "ar-MA" : "fr-MA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));

export function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Retire les accents pour la recherche insensible aux diacritiques. */
export const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

/** Libellé du genre : Homme | Femme | Mixte (toute variante est normalisée). */
export const genderLabel = (g: string, locale: Locale = "fr") =>
  GENDER_LABELS[normalizeGender(g) ?? "mixte"][locale];

export const statusLabel = (s: string) =>
  s === "in" ? "En stock" : s === "low" ? "Dernières pièces" : "Bientôt disponible";

/** Nombre de jours restants avant une date, borné à 0. */
export const daysUntil = (iso: string) =>
  Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000));

/** Contraste relatif approximatif pour choisir une couleur de texte. */
export function isDarkHex(hex: string) {
  const h = hex.replace("#", "");
  const v =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.55;
}
