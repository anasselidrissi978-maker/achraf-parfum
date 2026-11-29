"use client";

import { specLine } from "@/lib/perfume";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { crossSell } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { useCart, useUI } from "@/lib/store";
import { PRICES_PUBLISHED, totalPendingLabel } from "@/lib/pricing";
import { cx, formatPrice, formatProductPrice } from "@/lib/utils";
import { useCartTotals } from "@/components/layout/CartDrawer";
import { ButtonLink } from "@/components/ui/Button";
import { Quantity } from "@/components/ui/Field";
import {
  IconBag,
  IconClose,
  IconShield,
  IconTruck,
  IconWhatsapp,
} from "@/components/ui/Icons";
import { Breadcrumbs, EmptyState } from "@/components/ui/misc";

export default function PanierPage() {
  const locale = getLocaleFromPathname(usePathname());
  const t = useCartTotals();
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const add = useCart((s) => s.add);
  const toast = useUI((s) => s.toast);

  const suggestions = useMemo(() => {
    const first = t.items[0]?.product;
    if (!first) return [];
    return crossSell(first, 4).filter(
      (p) => !t.items.some((i) => i.product.slug === p.slug),
    );
  }, [t.items]);

  const progress = Math.min(
    100,
    t.freeShippingFrom ? ((t.freeShippingFrom - t.missingForFree) / t.freeShippingFrom) * 100 : 0,
  );

  return (
    <>
      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Panier" }]} />
      </div>

      <section className="shell pb-24 pt-10">
        <h1 className="text-d2">
          Votre <span className="display-italic text-gold-dark">panier</span>
        </h1>

        {t.count === 0 ? (
          <EmptyState
            icon={<IconBag width={42} height={42} strokeWidth={0.8} />}
            title="Votre panier est vide"
            body="Le plus dur, c'est de choisir. Nos meilleures ventes sont un bon point de départ — ou laissez le quiz décider pour vous."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <ButtonLink href={localePath(locale, "/boutique")}>Découvrir la boutique</ButtonLink>
                <ButtonLink href={localePath(locale, "/quiz")} variant="outline">
                  Faire le quiz
                </ButtonLink>
              </div>
            }
          />
        ) : (
          <div className="mt-10 grid gap-14 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
            {/* Lignes */}
            <div>
              {/* Livraison offerte — le seuil reste une affirmation de prix,
                  masqué tant que les tarifs ne sont pas publiés. */}
              <div className="border border-forest/12 bg-forest-tint/45 px-5 py-4">
                <p className="text-sm text-forest">
                  {!PRICES_PUBLISHED || t.freeShippingFrom === null ? (
                    <>
                      Nous vous confirmons le montant total et les frais de livraison sur
                      WhatsApp.
                    </>
                  ) : t.missingForFree > 0 ? (
                    <>
                      Plus que{" "}
                      <strong className="tnum font-medium">
                        {formatPrice(t.missingForFree)}
                      </strong>{" "}
                      pour bénéficier de la livraison offerte.
                    </>
                  ) : (
                    <>✦ Livraison offerte — vous y êtes.</>
                  )}
                </p>
                <div className={cx("mt-3 h-px w-full bg-forest/15", (!PRICES_PUBLISHED || t.freeShippingFrom === null) && "hidden")}>
                  <div
                    className="h-px bg-gold transition-[width] duration-1000 ease-[var(--ease-expo)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <ul className="mt-8 divide-y divide-forest/10 border-y border-forest/10">
                {t.items.map(({ line, product: p }) => (
                  <li key={p.slug} className="flex gap-5 py-6 sm:gap-7">
                    <Link
                      href={localePath(locale, `/parfum/${p.slug}`)}
                      className="shrink-0 overflow-hidden bg-cream"
                    >
                      <Image
                        src={p.images.card}
                        alt={p.name}
                        width={240}
                        height={300}
                        className="h-32 w-[6.5rem] object-cover sm:h-40 sm:w-32"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-2xs uppercase tracking-[0.18em] text-gold-dark">
                            {p.house.replace(/-/g, " ")}
                          </p>
                          <h2 className="mt-1 font-display text-[1.45rem] font-light leading-tight">
                            <Link href={localePath(locale, `/parfum/${p.slug}`)} className="link-underline">
                              {p.name}
                            </Link>
                          </h2>
                          <p className="mt-1 text-2xs text-muted">
                            {specLine(p, [p.familyLabel])}
                          </p>
                          {p.inspiredBy && (
                            <p className="mt-1 text-2xs italic text-faint">
                              dans l&apos;esprit de {p.inspiredBy}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            remove(p.slug);
                            toast({ title: "Retiré du panier", body: p.name });
                          }}
                          aria-label={`Retirer ${p.name}`}
                          className="shrink-0 text-faint transition-colors hover:text-danger"
                        >
                          <IconClose width={17} height={17} />
                        </button>
                      </div>

                      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-5">
                        <Quantity
                          value={line.qty}
                          onChange={(n) => setQty(p.slug, n)}
                        />
                        {PRICES_PUBLISHED && (
                          <div className="text-right">
                            <p
                              className={cx(
                                "tnum text-lg",
                                p.compareAt && "text-wine",
                              )}
                            >
                              {formatProductPrice(p.price * line.qty)}
                            </p>
                            {p.compareAt && (
                              <p className="tnum text-2xs text-success">
                                économie{" "}
                                {formatPrice((p.compareAt - p.price) * line.qty)}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href={localePath(locale, "/boutique")}
                  className="inline-flex items-center gap-2 text-2xs uppercase tracking-[0.18em] text-forest link-underline"
                >
                  ← Continuer mes achats
                </Link>
              </div>

              {/* Suggestions */}
              {suggestions.length > 0 && (
                <section className="mt-16">
                  <p className="eyebrow">Cela se porte bien avec</p>
                  <h2 className="mt-3 text-d5">Complétez votre commande</h2>
                  <ul className="mt-7 grid gap-5 sm:grid-cols-2">
                    {suggestions.slice(0, 4).map((p) => (
                      <li
                        key={p.slug}
                        className="flex items-center gap-4 border border-forest/10 p-3"
                      >
                        <Image
                          src={p.images.card}
                          alt=""
                          width={140}
                          height={175}
                          className="h-20 w-16 shrink-0 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <Link
                            href={localePath(locale, `/parfum/${p.slug}`)}
                            className="block truncate font-display text-[1.15rem] font-light link-underline"
                          >
                            {p.name}
                          </Link>
                          <p className="truncate text-2xs text-muted">{p.familyLabel}</p>
                          {PRICES_PUBLISHED && (
                            <p className="tnum mt-1 text-sm">{formatProductPrice(p.price)}</p>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            add(p.slug);
                            toast({
                              title: "Ajouté au panier",
                              body: p.name,
                              image: p.images.card,
                            });
                          }}
                          className="shrink-0 border border-forest/20 px-3.5 py-2 text-[0.6rem] uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-cream"
                        >
                          Ajouter
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Récapitulatif */}
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="border border-forest/12 bg-cream/35 p-7">
                <h2 className="font-display text-[1.6rem] font-light">Récapitulatif</h2>

                {PRICES_PUBLISHED ? (
                  <dl className="mt-6 space-y-2.5 border-t border-forest/10 pt-6 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted">Sous-total ({t.count} articles)</dt>
                      <dd className="tnum">{formatPrice(t.subtotal)}</dd>
                    </div>
                    {t.saved > 0 && (
                      <div className="flex justify-between text-success">
                        <dt>Remises produits</dt>
                        <dd className="tnum">−{formatPrice(t.saved)}</dd>
                      </div>
                    )}
                    {t.couponValue > 0 && (
                      <div className="flex justify-between text-success">
                        <dt>Code promo (−{t.pct} %)</dt>
                        <dd className="tnum">−{formatPrice(t.couponValue)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <dt className="text-muted">Livraison</dt>
                      <dd className="tnum">
                        {t.shipping === 0 ? (
                          <span className="text-success">Offerte</span>
                        ) : (
                          formatPrice(t.shipping)
                        )}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between border-t border-forest/10 pt-4">
                      <dt className="font-display text-[1.4rem] font-light">Total</dt>
                      <dd className="tnum font-display text-[1.6rem]">
                        {formatPrice(t.total)}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <div className="mt-7 border-t border-forest/10 pt-6">
                    <p className="text-sm text-muted">
                      {t.count} article{t.count > 1 ? "s" : ""} sélectionné
                      {t.count > 1 ? "s" : ""}
                    </p>
                    <p className="mt-2 font-display text-[1.5rem] font-light italic leading-snug text-gold-dark">
                      {totalPendingLabel.fr}
                    </p>
                  </div>
                )}

                <ButtonLink href={localePath(locale, "/commande")} block size="lg" className="mt-7">
                  Passer commande
                </ButtonLink>

                <ul className="mt-7 space-y-3 border-t border-forest/10 pt-6 text-2xs">
                  <li className="flex items-start gap-2.5">
                    <IconTruck width={15} height={15} className="mt-0.5 shrink-0 text-gold-dark" />
                    <span className="text-muted">
                      Livraison à domicile · frais indiqués avant validation
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <IconShield width={15} height={15} className="mt-0.5 shrink-0 text-gold-dark" />
                    <span className="text-muted">
                      Paiement à la livraison ou en magasin selon le mode choisi
                    </span>
                  </li>
                </ul>
              </div>

              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex h-12 items-center justify-center gap-2.5 border border-forest/18 text-2xs uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                <IconWhatsapp width={16} height={16} />
                Commander par WhatsApp
              </a>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
