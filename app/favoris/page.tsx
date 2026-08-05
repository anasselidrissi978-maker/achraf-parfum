"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { bestSellers, getProducts } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { useCart, useUI, useWishlist } from "@/lib/store";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";
import { ProductGrid } from "@/components/product/ProductCard";
import { ProductRail } from "@/components/product/ProductRail";
import { Button, ButtonLink } from "@/components/ui/Button";
import { IconHeart } from "@/components/ui/Icons";
import { Breadcrumbs, EmptyState } from "@/components/ui/misc";
import { ProductCardSkeleton } from "@/components/ui/primitives";

export default function FavorisPage() {
  const locale = getLocaleFromPathname(usePathname());
  const slugs = useWishlist((s) => s.slugs);
  const clear = useWishlist((s) => s.clear);
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const toast = useUI((s) => s.toast);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const items = mounted ? getProducts(slugs) : [];
  const available = items.filter((p) => p.status !== "soon");
  const total = available.reduce((n, p) => n + p.price, 0);

  return (
    <>
      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Favoris" }]} />
      </div>

      <section className="shell pb-24 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Votre sélection</p>
            <h1 className="mt-3 text-d2">
              Mes <span className="display-italic text-gold-dark">favoris</span>
            </h1>
            {mounted && items.length > 0 && (
              <p className="mt-4 text-base text-muted">
                {items.length} parfum{items.length > 1 ? "s" : ""} conservé
                {items.length > 1 ? "s" : ""}
                {PRICES_PUBLISHED && (
                  <>
                    {" "}
                    — total <span className="tnum text-forest">{formatPrice(total)}</span>
                  </>
                )}
              </p>
            )}
          </div>

          {mounted && available.length > 1 && (
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => {
                  available.forEach((p) => add(p.slug));
                  toast({
                    title: "Favoris ajoutés au panier",
                    body: `${available.length} parfums`,
                    tone: "success",
                    href: "/panier",
                  });
                  openCart();
                }}
              >
                Tout ajouter au panier
              </Button>
              <Button variant="ghost" onClick={clear}>
                Vider la liste
              </Button>
            </div>
          )}
        </div>

        {!mounted ? (
          <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={<IconHeart width={40} height={40} strokeWidth={0.8} />}
            title="Aucun favori pour l'instant"
            body="Cliquez sur le cœur d'un parfum pour le retrouver ici. Vos favoris restent enregistrés sur cet appareil."
            action={<ButtonLink href={localePath(locale, "/boutique")}>Parcourir la boutique</ButtonLink>}
          />
        ) : (
          <ProductGrid products={items} className="mt-14" />
        )}
      </section>

      {mounted && items.length > 0 && (
        <section className="border-t border-forest/10 bg-cream/40 py-[var(--spacing-section)]">
          <div className="shell">
            <p className="eyebrow">Dans le même esprit</p>
            <h2 className="mt-3 text-d4">Vous aimerez peut-être aussi</h2>
            <ProductRail
              products={bestSellers.filter((p) => !slugs.includes(p.slug)).slice(0, 8)}
              className="mt-10"
            />
          </div>
        </section>
      )}
    </>
  );
}
