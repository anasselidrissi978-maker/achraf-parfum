"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getProduct } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { term } from "@/lib/i18n/scent";
import { useCart, useUI, useWishlist } from "@/lib/store";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { translations } from "@/lib/translation";
import { cx, formatPrice } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Quantity } from "@/components/ui/Field";
import { IconHeart } from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Overlay";
import { Badge, Meter, Price, Rating } from "@/components/ui/primitives";

export function QuickView() {
  const locale = getLocaleFromPathname(usePathname());
  const l = translations.product;
  const slug = useUI((s) => s.quickView);
  const setQuickView = useUI((s) => s.setQuickView);
  const openCart = useUI((s) => s.openCart);
  const toast = useUI((s) => s.toast);
  const add = useCart((s) => s.add);
  const wishlisted = useWishlist((s) => (slug ? s.slugs.includes(slug) : false));
  const toggleWish = useWishlist((s) => s.toggle);
  const [qty, setQty] = useState(1);

  const p = slug ? getProduct(slug) : undefined;
  const close = () => {
    setQuickView(null);
    setQty(1);
  };

  return (
    <Modal open={!!p} onClose={close} size="xl" className="bg-ivory">
      {p && (
        <div className="grid md:grid-cols-2">
          <div className="relative bg-cream">
            <Image
              src={p.images.hero}
              alt={p.name}
              width={1000}
              height={1000}
              className="h-full max-h-[34rem] w-full object-cover"
            />
            {p.compareAt && (
              <span className="absolute start-4 top-4 bg-wine px-2.5 py-1.5 text-[0.6rem] uppercase tracking-[0.14em] text-cream">
                {l.limitedOffer[locale]}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-5 p-7 sm:p-10">
            <div>
              <p className="eyebrow">{p.house.replace(/-/g, " ")}</p>
              <h2 className="mt-2.5 text-d4">{p.name}</h2>
              <p className="mt-2 text-sm text-muted">
                {term("family", p.familyLabel, locale)} · {term("gender", p.gender, locale)} ·{" "}
                {term("concentration", p.concentrationLabel, locale)} · {p.size} ml
              </p>
            </div>

            <Rating value={p.rating} count={p.reviewCount} />

            <Price value={p.price} compareAt={p.compareAt} size="lg" />

            <p className="text-sm leading-relaxed text-ink-soft">{p.familyDesc}</p>

            {p.inspiredBy && (
              <p className="border-s-2 border-gold/50 ps-4 text-sm italic leading-relaxed text-muted">
                {l.inspiredBy[locale]}{" "}
                <strong className="not-italic font-medium text-forest">{p.inspiredBy}</strong> —{" "}
                {p.inspiredHouse}
              </p>
            )}

            <div className="grid grid-cols-3 gap-4 border-y border-forest/10 py-5">
              <Meter label={l.intensity[locale]} value={p.intensity} />
              <Meter label={l.longevity[locale]} value={p.longevity} />
              <Meter label={l.projection[locale]} value={p.sillage} />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {p.seasons.map((s) => (
                <Badge key={s} tone="sage">
                  {term("season", s, locale)}
                </Badge>
              ))}
              {p.occasions.slice(0, 2).map((o) => (
                <Badge key={o}>{term("occasion", o, locale)}</Badge>
              ))}
            </div>

            <div className="mt-auto space-y-3 pt-2">
              {p.status === "soon" ? (
                <ButtonLink
                  href={localePath(locale, `/parfum/${p.slug}`)}
                  block
                  size="lg"
                  onClick={close}
                >
                  {l.notifyArrival[locale]}
                </ButtonLink>
              ) : (
                <div className="flex gap-3">
                  <Quantity value={qty} onChange={setQty} />
                  <Button
                    block
                    size="lg"
                    onClick={() => {
                      add(p.slug, qty);
                      toast({
                        title: l.addedToCart[locale],
                        body: `${p.name} · ${qty} × ${p.size} ml`,
                        image: p.images.card,
                      });
                      close();
                      openCart();
                    }}
                  >
                    {PRICES_PUBLISHED
                      ? `${l.addToCart[locale]} — ${formatPrice(p.price * qty)}`
                      : l.addToCart[locale]}
                  </Button>
                </div>
              )}

              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={() => toggleWish(p.slug)}
                  className={cx(
                    "inline-flex items-center gap-2 text-2xs uppercase tracking-[0.14em] transition-colors",
                    wishlisted ? "text-wine" : "text-muted hover:text-wine",
                  )}
                >
                  <IconHeart width={15} height={15} filled={wishlisted} />
                  {wishlisted ? l.inWishlist[locale] : l.addToWishlist[locale]}
                </button>
                <Link
                  href={localePath(locale, `/parfum/${p.slug}`)}
                  onClick={close}
                  className="text-2xs uppercase tracking-[0.14em] text-gold-dark link-underline"
                >
                  {l.fullSheet[locale]} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
