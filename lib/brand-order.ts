export const BRAND_ORDER = [
  { slug: "gulf-orchid", name: "Gulf Orchid", expectedCount: 39 },
  { slug: "riiffs-perfumes", name: "Riiffs", expectedCount: 22 },
  { slug: "maison-asrar", name: "Maison Asrar", expectedCount: 24 },
  { slug: "ibraq", name: "IBRAQ", expectedCount: 26 },
  { slug: "gissah", name: "GISSAH", expectedCount: 13 },
  { slug: "afnan", name: "Afnan", expectedCount: 0 },
  { slug: "lattafa", name: "Lattafa", expectedCount: 0 },
  { slug: "maison-alhambra", name: "Maison Alhambra", expectedCount: 0 },
  { slug: "zimaya", name: "Zimaya", expectedCount: 0 },
  { slug: "nusuk", name: "NUSUK", expectedCount: 1 },
] as const;

export function orderedBrands(brands: { slug: string; name: string; count: number }[]) {
  return BRAND_ORDER.map((wanted) => {
    const found = brands.find((brand) => brand.slug === wanted.slug);
    return found ?? { ...wanted, count: 0 };
  });
}
