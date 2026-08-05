"use client";

import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import { usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { discountPct } from "@/lib/catalog";
import { useCart, useCompare, useUI, useWishlist } from "@/lib/store";
import { cx, genderLabel } from "@/lib/utils";
import { getLocaleFromPathname, localePath, type Locale } from "@/lib/locale";
import { term } from "@/lib/i18n/scent";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { translations } from "@/lib/translation";
import { IconBag, IconEye, IconHeart, IconScale } from "@/components/ui/Icons";
import { Price, Rating } from "@/components/ui/primitives";

const BADGE = "px-2 py-1 text-[0.6rem] font-medium uppercase tracking-[0.14em]";

function Flags({ p, locale }: { p: Product; locale: Locale }) {
  const off = discountPct(p);
  const soon = p.status === "soon";
  const l = translations.product;

  return (
    <div className="pointer-events-none absolute start-3 top-3 z-20 flex flex-col items-start gap-1.5">
      {off > 0 && <span className={cx(BADGE, "bg-wine text-cream")}>−{off}%</span>}
      {p.isNew && !soon && (
        <span className={cx(BADGE, "bg-forest text-cream")}>{l.badgeNew[locale]}</span>
      )}
      {p.isBestSeller && !p.isNew && !soon && (
        <span className={cx(BADGE, "bg-forest-deep text-gold-light")}>
          {l.badgeBestSeller[locale]}
        </span>
      )}
      {p.status === "low" && (
        <span className={cx(BADGE, "bg-gold text-forest-deep")}>{l.badgeLow[locale]}</span>
      )}
      {soon && (
        <span className={cx(BADGE, "bg-paper/90 text-forest-deep")}>{l.badgeSoon[locale]}</span>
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
  const locale = getLocaleFromPathname(usePathname());
  const l = translations.product;
  const productHref = localePath(locale, `/parfum/${p.slug}`);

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
      title: l.addedToCart[locale],
      body: `${p.name} · ${p.size} ml`,
      image: p.images.card,
      // Le Toaster localise déjà `href` lui-même — voir components/ui/Toaster.
      href: "/panier",
    });
    openCart();
  };

  if (layout === "list") {
    return (
      <article className="group grid grid-cols-[7.5rem_1fr] gap-5 border-b border-forest/10 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
        <Link href={productHref} className="relative block overflow-hidden bg-cream">
          <Image
            src={p.images.card}
            alt={p.name}
            width={400}
            height={500}
            sizes="(max-width: 640px) 120px, 176px"
            className="ratio-bottle w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.05]"
          />
          <Flags p={p} locale={locale} />
        </Link>
        <div className="flex min-w-0 flex-col justify-center gap-2">
          <p className="text-2xs uppercase tracking-[0.2em] text-gold-dark">
            {p.house.replace(/-/g, " ")}
          </p>
          <h3 className="font-display text-[1.4rem] font-light leading-tight">
            <Link href={productHref} className="link-underline">
              {p.name}
            </Link>
          </h3>
          <p className="text-sm text-muted">
            {term("family", p.familyLabel, locale)} · {term("gender", p.gender, locale)} ·{" "}
            {term("concentration", p.concentrationLabel, locale)}
          </p>
          {showInspiration && p.inspiredBy && (
            <p className="text-2xs italic text-muted">
              {l.inspiredBy[locale]} {p.inspiredBy} — {p.inspiredHouse}
            </p>
          )}
          <Rating value={p.rating} count={p.reviewCount} className="mt-0.5" />
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <Price value={p.price} compareAt={p.compareAt} locale={locale} />
            {soon ? (
              <Link
                href={productHref}
                className="link-underline text-2xs uppercase tracking-[0.16em] text-gold-dark"
              >
                {l.notifyMe[locale]}
              </Link>
            ) : (
              <button
                onClick={handleAdd}
                className="link-underline text-2xs uppercase tracking-[0.16em] text-forest"
              >
                {l.addToCart[locale]}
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
        <Link href={productHref} className="block" tabIndex={-1} aria-hidden>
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

        <Flags p={p} locale={locale} />

        {/* Voile au survol */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest-deep/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

        {/* Actions latérales */}
        <div className="absolute end-3 top-3 z-20 flex flex-col gap-1.5 opacity-0 transition-all duration-500 ease-[var(--ease-expo)] focus-within:opacity-100 group-hover:opacity-100 max-md:opacity-100">
          <button
            onClick={() => toggleWish(p.slug)}
            aria-label={
              wishlisted ? l.removeFromWishlist[locale] : l.addToWishlist[locale]
            }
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
            aria-label={l.quickView[locale]}
            className="grid size-9 place-items-center bg-paper/92 text-forest-deep backdrop-blur-sm transition-colors duration-300 hover:text-gold-dark max-sm:hidden"
          >
            <IconEye width={16} height={16} />
          </button>
          <button
            onClick={() => toggleCompare(p.slug)}
            aria-label={l.compare[locale]}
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
              href={productHref}
              className="flex h-11 items-center justify-center gap-2 bg-paper/95 text-2xs font-medium uppercase tracking-[0.16em] text-forest-deep backdrop-blur-sm transition-colors hover:bg-forest hover:text-cream"
            >
              {l.notifyMe[locale]}
            </Link>
          ) : (
            <button
              onClick={handleAdd}
              className="flex h-11 w-full items-center justify-center gap-2 bg-paper/95 text-2xs font-medium uppercase tracking-[0.16em] text-forest-deep backdrop-blur-sm transition-colors hover:bg-forest hover:text-cream"
            >
              <IconBag width={15} height={15} />
              {l.addToCart[locale]}
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[0.65rem] uppercase tracking-[0.2em] text-gold-dark">
          {p.house.replace(/-/g, " ")}
        </p>
        <h3 className="mt-1.5 font-display text-[1.3rem] font-light leading-snug">
          <Link href={productHref} className="link-underline">
            <span className="absolute inset-0 z-10" aria-hidden />
            {p.name}
          </Link>
        </h3>
        <p className="mt-1 text-2xs text-muted">
          {term("family", p.familyLabel, locale)} · {p.size} ml
        </p>
        {showInspiration && p.inspiredBy && (
          <p className="mt-1.5 text-2xs italic leading-snug text-faint">
            {l.inspiredBy[locale]} {p.inspiredBy}
          </p>
        )}
        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <Price value={p.price} compareAt={p.compareAt} locale={locale} size="sm" />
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
