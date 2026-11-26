export const CATALOG_PAGE_SIZE = 16;

const FILTER_QUERY_KEYS = new Set([
  "q", "genre", "maison", "famille", "createur", "prix", "saison",
  "concentration", "inspiration", "promo", "nouveau", "dispo", "tri",
]);

export function parseCatalogPage(value: string | null | undefined): number | null {
  if (value == null) return 1;
  if (!/^[1-9]\d*$/.test(value)) return null;
  const page = Number(value);
  return Number.isSafeInteger(page) ? page : null;
}

export function hasCatalogFilters(params: Record<string, unknown>): boolean {
  return Object.keys(params).some((key) => FILTER_QUERY_KEYS.has(key));
}
