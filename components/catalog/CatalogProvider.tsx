"use client";

import { createContext, useContext, useEffect, useMemo } from "react";
import type { PublicCatalog } from "@/lib/public-catalog";
import type { Product } from "@/lib/types";
import type { DeliveryTerms } from "@/lib/delivery-terms";
import { useCart } from "@/lib/store";
import { trackEcommerce } from "@/lib/ecommerce";

const EMPTY: PublicCatalog = { products: [], brands: [], categories: [] };
const CatalogContext = createContext<PublicCatalog & { deliveryTerms: DeliveryTerms | null }>({ ...EMPTY, deliveryTerms: null });

export function CatalogProvider({ catalog, deliveryTerms, children }: { catalog: PublicCatalog; deliveryTerms: DeliveryTerms | null; children: React.ReactNode }) {
  useEffect(() => {
    const index = new Map(catalog.products.map((product) => [product.slug, product]));
    return useCart.subscribe((current, previous) => {
      if (!useCart.persist.hasHydrated()) return;
      const before = new Map(previous.lines.map((line) => [line.slug, line.qty]));
      const added = current.lines.flatMap((line) => {
        const quantity = line.qty - (before.get(line.slug) ?? 0);
        const product = index.get(line.slug);
        return quantity > 0 && product ? [{ product, quantity }] : [];
      });
      if (added.length) trackEcommerce("add_to_cart", added);
    });
  }, [catalog.products]);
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
