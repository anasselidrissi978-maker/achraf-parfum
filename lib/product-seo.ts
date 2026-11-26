import type { Locale } from "./locale";
import type { Product } from "./types";
import { genderLabel } from "./utils";

const SITE_NAME = "Achraf Parfum";

function productIdentity(product: Product) {
  const brand = product.brandName.trim();
  const name = product.name.trim();
  return brand && !name.toLocaleLowerCase().includes(brand.toLocaleLowerCase())
    ? `${name} ${brand}`
    : name;
}

export function productSeoTitle(product: Product, locale: Locale) {
  if (locale === "fr" && product.seoTitle?.trim()) {
    const withoutSite = product.seoTitle.trim().replace(/(?:\s*[|–—-]\s*Achraf Parfum)+\s*$/i, "").trim();
    if (withoutSite) {
      const size = product.size > 0 && !new RegExp(`\\b${product.size}\\s*ml\\b`, "i").test(withoutSite)
        ? ` ${product.size} ml`
        : "";
      const intent = /\bMaroc\b/i.test(withoutSite) ? "" : " – Acheter au Maroc";
      return `${withoutSite}${size}${intent} | ${SITE_NAME}`;
    }
  }

  const identity = productIdentity(product);
  const size = product.size > 0 ? ` ${product.size} ml` : "";
  return locale === "ar"
    ? `${identity}${size} | اشترِ في المغرب | ${SITE_NAME}`
    : `${identity}${size} – Acheter au Maroc | ${SITE_NAME}`;
}

export function productFallbackDescription(product: Product, locale: Locale) {
  const identity = productIdentity(product);
  const size = product.size > 0
    ? locale === "ar" ? `، ${product.size} مل` : `, ${product.size} ml`
    : "";
  return locale === "ar"
    ? `${identity}، عطر ${genderLabel(product.gender, locale)}${size}. التوصيل في جميع أنحاء المغرب والدفع عند الاستلام.`
    : `${identity}, parfum ${genderLabel(product.gender).toLowerCase()}${size}. Livraison partout au Maroc et paiement à la livraison.`;
}

export function productVisibleDescription(product: Product, locale: Locale) {
  const editorial = locale === "ar" ? product.descriptionAr : product.familyDesc;
  return editorial?.trim() || productFallbackDescription(product, locale);
}

export function productMetaDescription(product: Product, locale: Locale) {
  return locale === "fr" && product.seoDescription?.trim()
    ? product.seoDescription.trim()
    : productFallbackDescription(product, locale);
}
