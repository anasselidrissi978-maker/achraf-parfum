"use client";

import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import type { Product } from "@/lib/types";
import { discountPct } from "@/lib/catalog";
import { useCart, useCompare, useUI, useWishlist } from "@/lib/store";
import { cx, formatPrice, genderLabel } from "@/lib/utils";
import { IconBag, IconEye, IconHeart, IconScale } from "@/components/ui/Icons";
import { Rating } from "@/components/ui/primitives";

function Flags({ p }: { p: Product }) {
  const off = discountPct(p);
  return (
    <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-col items-start gap-1.5">
      {off > 0 && (
        <span className="bg-wine px-2 py-1 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-cream">
          −{off}%
        </span>
      )}
      {p.isNew && p.status !== "soon" && (
        <span className="bg-forest px-2 py-1 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-cream">
          Nouveauté
        </span>
      )}
      {p.status === "low" && (
        <span className="bg-gold px-2 py-1 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-forest-deep">
          Dernières pièces
        </span>
      )}
      {p.status === "soon" && (
        <span className="bg-paper/90 px-2 py-1 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-forest-deep">
          Bientôt
        </span>
      )}
    </div>
  );
}

export const ProductCard = memo(function ProductCard({
  product: p,
  priority,
  index = 0,
  layout = "grid",
  showInspiration = true,
}: {
  product: Product;
  priority?: boolean;
  index?: number;
  layout?: "grid" | "list";
  showInspiration?: boolean;
}) {
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const toast = useUI((s) => s.toast);
  const setQuickView = useUI((s) => s.setQuickView);
  const wishlisted = useWishlist((s) => s.slugs.includes(p.slug));
  const toggleWish = useWishlist((s) => s.toggle);
  const compared = useCompare((s) => s.slugs.includes(p.slug));
  const toggleCompare = useCompare((s) => s.toggle);

  const soon = p.status === "soon";

  const handleAdd = () => {
    add(p.slug);
    toast({
      title: "Ajouté au panier",
      body: `${p.name} · ${p.size} ml`,
      image: p.images.card,
      href: "/panier",
    });
    openCart();
  };

  if (layout === "list") {
    return (
      <article className="group grid grid-cols-[7.5rem_1fr] gap-5 border-b border-forest/10 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
        <Link href={`/parfum/${p.slug}`} className="relative block overflow-hidden bg-cream">
          <Image
            src={p.images.card}
            alt={p.name}
            width={400}
            height={500}
            sizes="(max-width: 640px) 120px, 176px"
            className="ratio-bottle w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.05]"
          />
          <Flags p={p} />
        </Link>
        <div className="flex min-w-0 flex-col justify-center gap-2">
          <p className="text-2xs uppercase tracking-[0.2em] text-gold-dark">
            {p.house.replace(/-/g, " ")}
          </p>
          <h3 className="font-display text-[1.4rem] font-light leading-tight">
            <Link href={`/parfum/${p.slug}`} className="link-underline">
              {p.name}
            </Link>
          </h3>
          <p className="text-sm text-muted">
            {p.familyLabel} · {genderLabel(p.gender)} · {p.concentrationLabel}
          </p>
          {showInspiration && p.inspiredBy && (
            <p className="text-2xs italic text-muted">
              Dans l&apos;esprit de {p.inspiredBy} — {p.inspiredHouse}
            </p>
          )}
          <Rating value={p.rating} count={p.reviewCount} className="mt-0.5" />
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <span className="tnum text-lg">
              <span className={cx(p.compareAt && "text-wine")}>{formatPrice(p.price)}</span>
              {p.compareAt && (
                <s className="ml-2 text-sm text-faint">{formatPrice(p.compareAt)}</s>
              )}
            </span>
            {soon ? (
              <Link
                href={`/parfum/${p.slug}`}
                className="text-2xs uppercase tracking-[0.16em] text-gold-dark link-underline"
              >
                Être averti
              </Link>
            ) : (
              <button
                onClick={handleAdd}
                className="text-2xs uppercase tracking-[0.16em] text-forest link-underline"
              >
                Ajouter au panier
              </button>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden bg-cream">
        <Link href={`/parfum/${p.slug}`} className="block" tabIndex={-1} aria-hidden>
          <Image
            src={p.images.card}
            alt=""
            width={800}
            height={1000}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 24vw"
            className="ratio-bottle w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-expo)] group-hover:scale-[1.06]"
          />
        </Link>

        <Flags p={p} />

        {/* Voile au survol */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest-deep/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

        {/* Actions latérales */}
        <div className="absolute right-3 top-3 z-20 flex flex-col gap-1.5 opacity-0 transition-all duration-500 ease-[var(--ease-expo)] focus-within:opacity-100 group-hover:opacity-100 max-md:opacity-100">
          <button
            onClick={() => toggleWish(p.slug)}
            aria-label={wishlisted ? "Retirer des favoris" : "Ajouter aux favoris"}
            aria-pressed={wishlisted}
            className={cx(
              "grid size-9 place-items-center bg-paper/92 backdrop-blur-sm transition-colors duration-300",
              wishlisted ? "text-wine" : "text-forest-deep hover:text-wine",
            )}
          >
            <IconHeart width={16} height={16} filled={wishlisted} />
          </button>
          <button
            onClick={() => setQuickView(p.slug)}
            aria-label="Aperçu rapide"
            className="grid size-9 place-items-center bg-paper/92 text-forest-deep backdrop-blur-sm transition-colors duration-300 hover:text-gold-dark max-sm:hidden"
          >
            <IconEye width={16} height={16} />
          </button>
          <button
            onClick={() => toggleCompare(p.slug)}
            aria-label="Comparer"
            aria-pressed={compared}
            className={cx(
              "grid size-9 place-items-center bg-paper/92 backdrop-blur-sm transition-colors duration-300 max-sm:hidden",
              compared ? "text-gold-dark" : "text-forest-deep hover:text-gold-dark",
            )}
          >
            <IconScale width={16} height={16} />
          </button>
        </div>

        {/* Ajout au panier */}
        <div className="absolute inset-x-3 bottom-3 z-20 translate-y-3 opacity-0 transition-all duration-600 ease-[var(--ease-expo)] group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100">
          {soon ? (
            <Link
              href={`/parfum/${p.slug}`}
              className="flex h-11 items-center justify-center gap-2 bg-paper/95 text-2xs font-medium uppercase tracking-[0.16em] text-forest-deep backdrop-blur-sm transition-colors hover:bg-forest hover:text-cream"
            >
              Être averti
            </Link>
          ) : (
            <button
              onClick={handleAdd}
              className="flex h-11 w-full items-center justify-center gap-2 bg-paper/95 text-2xs font-medium uppercase tracking-[0.16em] text-forest-deep backdrop-blur-sm transition-colors hover:bg-forest hover:text-cream"
            >
              <IconBag width={15} height={15} />
              Ajouter
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[0.65rem] uppercase tracking-[0.2em] text-gold-dark">
          {p.house.replace(/-/g, " ")}
        </p>
        <h3 className="mt-1.5 font-display text-[1.3rem] font-light leading-snug">
          <Link href={`/parfum/${p.slug}`} className="link-underline">
            <span className="absolute inset-0 z-10" aria-hidden />
            {p.name}
          </Link>
        </h3>
        <p className="mt-1 text-2xs text-muted">
          {p.familyLabel} · {p.size} ml
        </p>
        {showInspiration && p.inspiredBy && (
          <p className="mt-1.5 text-2xs italic leading-snug text-faint">
            dans l&apos;esprit de {p.inspiredBy}
          </p>
        )}
        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <span className={cx("tnum text-base", p.compareAt && "text-wine")}>
            {formatPrice(p.price)}
          </span>
          {p.compareAt && (
            <s className="tnum text-2xs text-faint">{formatPrice(p.compareAt)}</s>
          )}
        </div>
      </div>
    </article>
  );
});

export function ProductGrid({
  products,
  priorityCount = 4,
  className,
  showInspiration = true,
}: {
  products: Product[];
  priorityCount?: number;
  className?: string;
  showInspiration?: boolean;
}) {
  return (
    <div
      className={cx(
        "grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8",
        className,
      )}
    >
      {products.map((p, i) => (
        <ProductCard
          key={p.slug}
          product={p}
          index={i}
          priority={i < priorityCount}
          showInspiration={showInspiration}
        />
      ))}
    </div>
  );
}
