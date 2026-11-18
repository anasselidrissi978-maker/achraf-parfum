import { getHouse } from "./catalog";

/** Dirige chaque marque vers une page qui existe dans le catalogue actuel. */
export function brandPath(slug: string) {
  if (slug === "ibraq") return "/ibraq";
  if (getHouse(slug)) return `/maisons/${slug}`;
  return `/boutique?maison=${encodeURIComponent(slug)}`;
}
