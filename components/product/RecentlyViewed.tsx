"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/lib/catalog";
import { useRecent } from "@/lib/store";
import { ProductRail } from "./ProductRail";

export function RecentlyViewed({ exclude }: { exclude?: string }) {
  const slugs = useRecent((s) => s.slugs);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const items = getProducts(slugs.filter((s) => s !== exclude)).slice(0, 8);
  if (items.length < 2) return null;

  return (
    <section className="border-t border-forest/10 py-[var(--spacing-section)]">
      <div className="shell">
        <p className="eyebrow">Votre parcours</p>
        <h2 className="mt-3 text-d4">Récemment consultés</h2>
        <ProductRail products={items} className="mt-10" />
      </div>
    </section>
  );
}
