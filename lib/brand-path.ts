/**
 * Marques disposant d'une page dédiée dans le catalogue réel (Supabase).
 *
 * IBRAQ vit sur sa propre route historique (`/ibraq`), les autres sur
 * `/maisons/[slug]`. Toute marque absente de cette liste reste dirigée vers
 * la boutique filtrée tant que sa page dédiée n'est pas confirmée par le
 * client — ne pas étendre cette liste sans validation.
 */
export const DEDICATED_BRAND_SLUGS = ["maison-asrar", "riiffs-perfumes"] as const;

/** Dirige chaque marque vers une page qui existe dans le catalogue actuel. */
export function brandPath(slug: string) {
  if (slug === "ibraq") return "/ibraq";
  if ((DEDICATED_BRAND_SLUGS as readonly string[]).includes(slug)) return `/maisons/${slug}`;
  return `/boutique?maison=${encodeURIComponent(slug)}`;
}
