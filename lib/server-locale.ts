import { headers } from "next/headers";
import { DEFAULT_LOCALE, getLocaleFromHeader, type Locale } from "./locale";

/**
 * Locale de la page courante, côté serveur.
 *
 * Le proxy pose l'en-tête `x-achraf-locale` d'après le préfixe d'URL
 * (`/fr/...` ou `/ar/...`) sur chaque requête réécrite : c'est la source
 * fiable pour un Server Component, plus sûre que le cookie (qui ne reflète
 * que la dernière préférence, pas forcément la page qu'on est en train
 * de rendre).
 */
export async function pageLocale(): Promise<Locale> {
  const h = await headers();
  return getLocaleFromHeader(h) ?? DEFAULT_LOCALE;
}
