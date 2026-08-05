"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { discountPct } from "@/lib/catalog";
import { useCart, useUI } from "@/lib/store";
import { PRICES_PUBLISHED, pricePendingLabel } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { IconArrowRight, IconBag } from "@/components/ui/Icons";
import { Countdown } from "@/components/ui/misc";
import { ParallaxMedia, Reveal } from "@/components/ui/Reveal";

/** Fin de l'offre : dimanche 23h59 de la semaine en cours. */
function endOfWeek() {
  const d = new Date();
  const days = (7 - d.getDay()) % 7;
  d.setDate(d.getDate() + days);
  d.setHours(23, 59, 59, 0);
  return d.toISOString();
}

export function PromoWeek({ product }: { product: Product }) {
  const locale = getLocaleFromPathname(usePathname());
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const toast = useUI((s) => s.toast);
  const off = discountPct(product);

  return (
    <section className="relative overflow-hidden bg-[#1a120c] text-cream">
      <div className="grid lg:grid-cols-2">
        {/* Visuel */}
        <ParallaxMedia className="relative min-h-[58vh] lg:min-h-[42rem]">
          <Image
            src={product.images.hero}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </ParallaxMedia>

        {/* Contenu */}
        <div className="relative flex flex-col justify-center px-[var(--spacing-gutter)] py-16 lg:py-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="bg-wine px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.2em]">
                Promo de la semaine
              </span>
              <span className="text-[0.6rem] uppercase tracking-[0.2em] text-gold-light">
                −{off} %
              </span>
            </div>

            <p className="mt-8 text-2xs uppercase tracking-[0.2em] text-cream/45">
              {product.house.replace(/-/g, " ")} · {product.familyLabel}
            </p>

            <h2 className="mt-3 text-d2 text-cream">{product.name}</h2>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/60">
              {product.familyDesc}
              {product.inspiredBy && (
                <>
                  {" "}
                  Une interprétation d&apos;une justesse rare, dans l&apos;esprit de{" "}
                  <em className="not-italic text-cream/85">{product.inspiredBy}</em>.
                </>
              )}
            </p>

            <div className="mt-8 flex items-baseline gap-4">
              {PRICES_PUBLISHED ? (
                <>
                  <span className="tnum font-display text-[2.75rem] leading-none text-gold-light">
                    {formatPrice(product.price)}
                  </span>
                  {product.compareAt && (
                    <s className="tnum text-lg text-cream/35">
                      {formatPrice(product.compareAt)}
                    </s>
                  )}
                </>
              ) : (
                <span className="font-display text-[2rem] font-light italic leading-none text-gold-light">
                  {pricePendingLabel.fr}
                </span>
              )}
            </div>

            <div className="mt-10">
              <p className="text-2xs uppercase tracking-[0.2em] text-cream/45">
                L&apos;offre se termine dans
              </p>
              <Countdown to={endOfWeek()} className="mt-4 text-gold-light" />
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button
                variant="gold"
                size="lg"
                iconLeft={<IconBag width={16} height={16} />}
                onClick={() => {
                  add(product.slug);
                  toast({
                    title: "Ajouté au panier",
                    body: `${product.name} · ${product.size} ml`,
                    image: product.images.card,
                    href: "/panier",
                  });
                  openCart();
                }}
              >
                Profiter de l&apos;offre
              </Button>
              <ButtonLink
                href={localePath(locale, `/parfum/${product.slug}`)}
                size="lg"
                variant="ambience"
                className="border-cream/30 text-cream hover:bg-cream hover:text-[#1a120c]"
                icon={<IconArrowRight width={15} height={15} />}
              >
                Voir la fiche
              </ButtonLink>
            </div>

            <Link
              href={localePath(locale, "/promotions")}
              className="mt-8 inline-block text-2xs uppercase tracking-[0.18em] text-gold-light link-underline"
            >
              Toutes les promotions en cours →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
