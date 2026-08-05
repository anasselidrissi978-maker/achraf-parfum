"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { discountPct } from "@/lib/catalog";
import { useCart, useUI } from "@/lib/store";
import { PRICES_PUBLISHED, pricePendingLabel } from "@/lib/pricing";
import { cx, formatPrice } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { IconArrowRight, IconBag, IconCheck } from "@/components/ui/Icons";
import { Countdown } from "@/components/ui/misc";
import { Rating } from "@/components/ui/primitives";

/* ------------------------------ Offre flash ------------------------------ */

export function FlashDeal({
  product: p,
  endsAt,
  className,
}: {
  product: Product;
  endsAt: string;
  className?: string;
}) {
  const locale = getLocaleFromPathname(usePathname());
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const toast = useUI((s) => s.toast);
  const off = discountPct(p);
  const left = Math.max(3, p.stock % 17);

  return (
    <div
      className={cx(
        "grid overflow-hidden border border-wine/25 bg-linear-to-br from-wine/6 to-transparent lg:grid-cols-[1fr_1.1fr]",
        className,
      )}
    >
      <Link href={localePath(locale, `/parfum/${p.slug}`)} className="group relative block overflow-hidden bg-cream">
        <Image
          src={p.images.hero}
          alt={p.name}
          width={1000}
          height={1000}
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="h-full min-h-[22rem] w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-expo)] group-hover:scale-[1.05]"
        />
        <span className="absolute left-5 top-5 bg-wine px-3 py-1.5 text-2xs font-medium uppercase tracking-[0.16em] text-cream">
          −{off} %
        </span>
      </Link>

      <div className="flex flex-col justify-center p-8 lg:p-14">
        <p className="text-2xs uppercase tracking-[0.2em] text-gold-dark">
          {p.house.replace(/-/g, " ")} · {p.familyLabel}
        </p>
        <h2 className="mt-3 text-d3">
          <Link href={localePath(locale, `/parfum/${p.slug}`)} className="link-underline">
            {p.name}
          </Link>
        </h2>

        <div className="mt-4">
          <Rating value={p.rating} count={p.reviewCount} />
        </div>

        {p.inspiredBy && (
          <p className="mt-4 text-sm italic text-muted">
            Dans l&apos;esprit de {p.inspiredBy} — {p.inspiredHouse}
          </p>
        )}

        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">{p.familyDesc}</p>

        <div className="mt-7 flex flex-wrap items-baseline gap-4">
          {PRICES_PUBLISHED ? (
            <>
              <span className="tnum font-display text-[2.75rem] leading-none text-wine">
                {formatPrice(p.price)}
              </span>
              {p.compareAt && (
                <s className="tnum text-lg text-faint">{formatPrice(p.compareAt)}</s>
              )}
              {p.compareAt && (
                <span className="tnum text-sm text-success">
                  vous économisez {formatPrice(p.compareAt - p.price)}
                </span>
              )}
            </>
          ) : (
            <span className="font-display text-[2rem] font-light italic leading-none text-gold-dark">
              {pricePendingLabel.fr}
            </span>
          )}
        </div>

        <div className="mt-8">
          <p className="text-2xs uppercase tracking-[0.18em] text-muted">
            L&apos;offre expire dans
          </p>
          <Countdown to={endsAt} className="mt-3 text-wine" />
        </div>

        <div className="mt-7">
          <p className="text-2xs text-muted">
            <strong className="tnum text-wine">{left}</strong> flacons restants à ce prix
          </p>
          <div className="mt-2 h-px w-56 bg-forest/12">
            <div className="h-px bg-wine" style={{ width: `${(left / 17) * 100}%` }} />
          </div>
        </div>

        <div className="mt-9 flex flex-wrap gap-3">
          <Button
            size="lg"
            iconLeft={<IconBag width={16} height={16} />}
            onClick={() => {
              add(p.slug);
              toast({
                title: "Ajouté au panier",
                body: p.name,
                image: p.images.card,
                href: "/panier",
              });
              openCart();
            }}
          >
            J&apos;en profite
          </Button>
          <ButtonLink
            href={localePath(locale, `/parfum/${p.slug}`)}
            size="lg"
            variant="outline"
            icon={<IconArrowRight width={15} height={15} />}
          >
            La fiche complète
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- Packs -------------------------------- */

export function PackCard({
  title,
  text,
  items,
  saving,
}: {
  title: string;
  text: string;
  items: Product[];
  saving: number;
}) {
  const locale = getLocaleFromPathname(usePathname());
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const toast = useUI((s) => s.toast);
  const total = items.reduce((n, p) => n + p.price, 0);
  const packPrice = total - saving;

  return (
    <article className="flex h-full flex-col border border-forest/12 bg-cream/30">
      <div className="flex gap-px bg-forest/10">
        {items.map((p) => (
          <div key={p.slug} className="relative flex-1 overflow-hidden bg-cream">
            <Image
              src={p.images.card}
              alt={p.name}
              width={400}
              height={500}
              sizes="20vw"
              className="ratio-bottle w-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col p-7">
        <p className="eyebrow">Pack · {items.length} parfums</p>
        <h3 className="mt-3 font-display text-[1.6rem] font-light leading-tight">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>

        <ul className="mt-5 space-y-1.5">
          {items.map((p) => (
            <li key={p.slug} className="flex items-baseline justify-between gap-3 text-2xs">
              <Link href={localePath(locale, `/parfum/${p.slug}`)} className="text-ink-soft link-underline">
                {p.name}
              </Link>
              {PRICES_PUBLISHED && (
                <span className="tnum text-faint">{formatPrice(p.price)}</span>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          {PRICES_PUBLISHED ? (
            <>
              <div className="flex items-baseline gap-3">
                <span className="tnum font-display text-[1.85rem] leading-none text-forest">
                  {formatPrice(packPrice)}
                </span>
                <s className="tnum text-sm text-faint">{formatPrice(total)}</s>
              </div>
              <p className="mt-1.5 tnum text-2xs text-success">
                Économie de {formatPrice(saving)}
              </p>
            </>
          ) : (
            <p className="font-display text-[1.35rem] font-light italic leading-none text-gold-dark">
              {pricePendingLabel.fr}
            </p>
          )}
          <Button
            block
            className="mt-5"
            onClick={() => {
              items.forEach((p) => add(p.slug));
              toast({
                title: "Pack ajouté au panier",
                body: `${title} · ${items.length} parfums`,
                image: items[0].images.card,
                href: "/panier",
                tone: "success",
              });
              openCart();
            }}
          >
            Ajouter le pack
          </Button>
        </div>
      </div>
    </article>
  );
}

/* ----------------------------- Codes promo ----------------------------- */

export function PromoCodeCard({
  code,
  pct,
  label,
  note,
}: {
  code: string;
  pct: number;
  label: string;
  note: string;
}) {
  const [copied, setCopied] = useState(false);
  const toast = useUI((s) => s.toast);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast({ title: "Code copié", body: code, tone: "success" });
      setTimeout(() => setCopied(false), 2600);
    } catch {
      toast({ title: "Copie impossible", body: `Saisissez ${code} manuellement.`, tone: "danger" });
    }
  };

  return (
    <button
      onClick={copy}
      className="group relative w-full overflow-hidden border border-dashed border-gold/45 bg-gold/6 p-8 text-left transition-colors duration-500 hover:bg-gold/12"
    >
      <span className="absolute -right-8 -top-8 grid size-24 place-items-center rounded-pill bg-gold/12 font-display text-[1.5rem] text-gold-light">
        −{pct}%
      </span>

      <p className="text-2xs uppercase tracking-[0.2em] text-gold-light/80">{label}</p>
      <p className="mt-4 font-display text-[2rem] font-light tracking-[0.14em] text-cream">
        {code}
      </p>
      <p className="mt-3 max-w-[16rem] text-2xs leading-relaxed text-cream/45">{note}</p>

      <span
        className={cx(
          "mt-6 inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] transition-colors duration-400",
          copied ? "text-success" : "text-gold-light",
        )}
      >
        {copied ? (
          <>
            <IconCheck width={14} height={14} /> Copié
          </>
        ) : (
          "Cliquer pour copier"
        )}
      </span>
    </button>
  );
}
