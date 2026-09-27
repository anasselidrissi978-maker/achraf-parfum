import type { Locale, LocalizedText } from "./locale";
import type { Product } from "./types";

/* ------------------------------------------------------------------
   Politique d'affichage des prix.

   Les tarifs de la maison ne sont pas encore arrêtés. Tant que
   `PRICES_PUBLISHED` vaut `false`, AUCUN montant n'est affiché sur le
   site : ni prix, ni remise, ni total. Les montants restent présents
   dans le catalogue et dans le panier — seul l'affichage est neutralisé.

   Pour publier les prix : passer `PRICES_PUBLISHED` à `true`.
   Rien d'autre à modifier, toutes les surfaces repassent en montants réels.
------------------------------------------------------------------- */

export const PRICES_PUBLISHED = true;

/** Libellé long — fiche produit, panier, listes. */
export const pricePendingLabel: LocalizedText = {
  fr: "Prix bientôt disponible",
  ar: "السعر متاح قريبًا",
};

/** Libellé court — badges, vignettes, espaces contraints. */
export const pricePendingShort: LocalizedText = {
  fr: "Bientôt disponible",
  ar: "قريبًا",
};

/** Produit dont le prix n'est pas renseigné (0 en base) : jamais « 0 MAD ». */
export const priceOnRequestLabel: LocalizedText = {
  fr: "Prix sur demande",
  ar: "السعر عند الطلب",
};

/** Montant total d'une commande, tant que les prix ne sont pas publiés. */
export const totalPendingLabel: LocalizedText = {
  fr: "Montant confirmé à la commande",
  ar: "يُؤكَّد المبلغ عند الطلب",
};

export const priceLabel = (locale: Locale = "fr") => pricePendingLabel[locale];
export const priceShort = (locale: Locale = "fr") => pricePendingShort[locale];
export const totalLabel = (locale: Locale = "fr") => totalPendingLabel[locale];

/** Un montant peut-il être affiché ? */
export const canShowPrice = () => PRICES_PUBLISHED;

/**
 * Une remise ne s'affiche que si les prix sont publiés : un pourcentage
 * calculé sur des tarifs provisoires reste une affirmation de prix.
 */
export const canShowDiscount = (p?: Product) =>
  PRICES_PUBLISHED && Boolean(p?.compareAt);
