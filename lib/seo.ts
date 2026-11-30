import type { Locale } from "./locale";
import { SITE } from "./nav";

export const SEO_TITLE = "Achraf Parfum | Parfums de luxe au Maroc";
export const SEO_TITLE_AR = "Achraf Parfum | عطور في المغرب";

export const SEO_DESCRIPTION =
  "Découvrez Achraf Parfum, boutique de parfums multimarque au Maroc. Parfums homme, femme et mixtes, marques disponibles et collections IBRAQ. Livraison partout au Maroc.";
export const SEO_DESCRIPTION_AR =
  "اكتشف عطور Achraf Parfum للنساء والرجال في المغرب، بما فيها مجموعة IBRAQ. التوصيل في جميع أنحاء المغرب والدفع عند الاستلام.";

export const HERO_SHARE_IMAGE = "/opengraph-image.png";

export function localizedPageUrl(locale: Locale, path = "/") {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}/${locale}${normalizedPath}`;
}

export function localizedAlternates(path = "/") {
  return {
    fr: localizedPageUrl("fr", path),
    ar: localizedPageUrl("ar", path),
    "x-default": localizedPageUrl("fr", path),
  };
}
