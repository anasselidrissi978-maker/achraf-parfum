"use client";

import { createContext, useContext, useMemo } from "react";
import type { PublicCatalog } from "@/lib/public-catalog";
import type { Product } from "@/lib/types";
import type { DeliveryTerms } from "@/lib/delivery-terms";

const EMPTY: PublicCatalog = { products: [], brands: [], categories: [] };
const CatalogContext = createContext<PublicCatalog & { deliveryTerms: DeliveryTerms | null }>({ ...EMPTY, deliveryTerms: null });

export function CatalogProvider({ catalog, deliveryTerms, children }: { catalog: PublicCatalog; deliveryTerms: DeliveryTerms | null; children: React.ReactNode }) {
  return <CatalogContext.Provider value={{ ...catalog, deliveryTerms }}>{children}</CatalogContext.Provider>;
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
