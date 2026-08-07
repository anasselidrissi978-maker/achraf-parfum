"use client";

import { createContext, useContext, useMemo } from "react";
import type { PublicCatalog } from "@/lib/public-catalog";
import type { Product } from "@/lib/types";

const EMPTY: PublicCatalog = { products: [], brands: [], categories: [] };
const CatalogContext = createContext<PublicCatalog>(EMPTY);

export function CatalogProvider({ catalog, children }: { catalog: PublicCatalog; children: React.ReactNode }) {
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  return useContext(CatalogContext);
}

export function useCatalogIndex() {
  const { products } = useCatalog();
  return useMemo(() => new Map(products.map((product) => [product.slug, product])), [products]);
}

export function productsBySlugs(products: Product[], slugs: string[]) {
  const index = new Map(products.map((product) => [product.slug, product]));
  return slugs.map((slug) => index.get(slug)).filter(Boolean) as Product[];
}
