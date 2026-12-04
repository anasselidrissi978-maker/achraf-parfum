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

function sizeSuffix(product: Product, identity: string) {
  if (!(product.size > 0)) return "";
  const compact = identity.toLocaleLowerCase().replace(/\s+/g, "");
  return new RegExp("(^|[^0-9])" + product.size + "ml", "i").test(compact)
    ? ""
    : ` ${product.size} ml`;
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
  const size = sizeSuffix(product, identity);
  return locale === "ar"
    ? `${identity}${size} | اشترِ في المغرب | ${SITE_NAME}`
    : `${identity}${size} – Acheter au Maroc | ${SITE_NAME}`;
}

export function productFallbackDescription(product: Product, locale: Locale) {
  const identity = productIdentity(product);
  const size = sizeSuffix(product, identity)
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
  if (locale === "fr" && product.seoDescription?.trim()) return product.seoDescription.trim();

  const editorial = (locale === "ar" ? product.descriptionAr : product.familyDesc)?.replace(/\s+/g, " ").trim();
  if (!editorial) return productFallbackDescription(product, locale);

  const identity = productIdentity(product);
  const prefix = editorial.toLocaleLowerCase().startsWith(product.name.toLocaleLowerCase())
    ? ""
    : identity + (locale === "ar" ? ": " : " : ");
  const limit = Math.max(40, 155 - prefix.length);
  if (editorial.length <= limit) return prefix + editorial;
  const excerpt = editorial.slice(0, limit - 1);
  const lastSpace = excerpt.lastIndexOf(" ");
  return prefix + excerpt.slice(0, lastSpace > limit * 0.65 ? lastSpace : excerpt.length).trimEnd() + "…";
}
