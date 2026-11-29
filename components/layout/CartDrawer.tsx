"use client";

import { specLine } from "@/lib/perfume";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { crossSell } from "@/lib/catalog";
import { useCatalog, useCatalogIndex } from "@/components/catalog/CatalogProvider";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { COUPONS, useCart, useUI } from "@/lib/store";
import { PRICES_PUBLISHED, totalPendingLabel } from "@/lib/pricing";
import { cx, formatPrice, formatProductPrice } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { IconBag, IconClose } from "@/components/ui/Icons";
import { Drawer } from "@/components/ui/Overlay";
import { EmptyState } from "@/components/ui/misc";

export function useCartTotals() {
  const lines = useCart((s) => s.lines);
  const coupon = useCart((s) => s.coupon);
  const catalogIndex = useCatalogIndex();
  const { deliveryTerms } = useCatalog();

  return useMemo(() => {
    const items = lines
      .map((l) => ({ line: l, product: catalogIndex.get(l.slug)! }))
      .filter((x) => x.product);
    const subtotal = items.reduce((n, x) => n + x.product.price * x.line.qty, 0);
    const saved = items.reduce(
      (n, x) => n + (x.product.compareAt ? (x.product.compareAt - x.product.price) * x.line.qty : 0),
      0,
    );
    const pct = coupon ? (COUPONS[coupon]?.pct ?? 0) : 0;
    const couponValue = Math.round((subtotal * pct) / 100);
    const afterCoupon = subtotal - couponValue;
    const freeShippingFrom = deliveryTerms?.freeDeliveryFrom ?? (deliveryTerms ? null : SITE.freeShippingFrom);
    const shippingFlat = deliveryTerms?.deliveryFee ?? SITE.shippingFlat;
    const shipping = items.length === 0 || (freeShippingFrom !== null && afterCoupon >= freeShippingFrom) ? 0 : shippingFlat;
    return {
      items,
      count: items.reduce((n, x) => n + x.line.qty, 0),
      subtotal,
      saved,
      couponValue,
      pct,
      shipping,
      freeShippingFrom,
      quoteFromDatabase: deliveryTerms !== null,
      total: afterCoupon + shipping,
      missingForFree: freeShippingFrom === null ? 0 : Math.max(0, freeShippingFrom - afterCoupon),
    };
  }, [lines, coupon, catalogIndex, deliveryTerms]);
}

export function CartDrawer() {
  const locale = getLocaleFromPathname(usePathname());
  const tr = (fr: string, ar: string) => locale === "ar" ? ar : fr;
  const open = useUI((s) => s.cartOpen);
  const close = useUI((s) => s.closeCart);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const add = useCart((s) => s.add);
  const t = useCartTotals();

  const suggestions = useMemo(() => {
    const first = t.items[0]?.product;
    if (!first) return [];
    return crossSell(first, 4).filter((p) => !t.items.some((i) => i.product.slug === p.slug));
  }, [t.items]);

  const progress = t.freeShippingFrom ? Math.min(100, ((t.freeShippingFrom - t.missingForFree) / t.freeShippingFrom) * 100) : 0;

  return (
    <Drawer
      open={open}
      onClose={close}
      title={`${tr("Panier", "السلة")}${t.count ? ` (${t.count})` : ""}`}
      footer={
        t.count > 0 ? (
          <div className="space-y-4">
            {PRICES_PUBLISHED ? (
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">{tr("Sous-total", "المجموع الفرعي")}</dt>
                  <dd className="tnum">{formatPrice(t.subtotal, locale)}</dd>
                </div>
                {t.couponValue > 0 && (
                  <div className="flex justify-between text-success">
                    <dt>{tr("Code promo", "رمز الخصم")} (−{t.pct}%)</dt>
                    <dd className="tnum">−{formatPrice(t.couponValue, locale)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-muted">{tr("Livraison", "التوصيل")}</dt>
                  <dd className="tnum">
                    {!t.quoteFromDatabase ? "—" : t.shipping === 0 ? (
                      <span className="text-success">{tr("Offerte", "مجاني")}</span>
                    ) : (
                      formatPrice(t.shipping, locale)
                    )}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-forest/10 pt-3 text-base">
                  <dt className="font-display text-[1.25rem] font-light">{tr("Total", "المجموع")}</dt>
                  <dd className="tnum text-[1.25rem]">{t.quoteFromDatabase ? formatPrice(t.total, locale) : "—"}</dd>
                </div>
              </dl>
            ) : (
              <p className="border-t border-forest/10 pt-3 font-display text-[1.15rem] font-light italic text-gold-dark">
                {totalPendingLabel[locale]}
              </p>
            )}
            <ButtonLink href={localePath(locale, "/commande")} onClick={close} block size="lg">
              {tr("Passer commande", "إتمام الطلب")}
            </ButtonLink>
            <button
              onClick={close}
              className="block w-full text-center text-2xs uppercase tracking-[0.16em] text-muted link-underline"
            >
              {tr("Continuer mes achats", "متابعة التسوق")}
            </button>
          </div>
        ) : undefined
      }
    >
      {t.count === 0 ? (
        <EmptyState
          icon={<IconBag width={38} height={38} strokeWidth={0.9} />}
          title={tr("Votre panier est vide", "السلة فارغة")}
          body={tr("Laissez-vous guider : nos meilleures ventes sont un excellent point de départ.", "تصفح مجموعة العطور واختر ما يناسبك.")}
          action={
            <ButtonLink href={localePath(locale, "/boutique")} onClick={close} variant="outline">
              {tr("Découvrir la boutique", "تصفح المتجر")}
            </ButtonLink>
          }
        />
      ) : (
        <div className="pb-6">
          {/* Progression livraison offerte — masquée tant que les tarifs
              ne sont pas publiés (le seuil serait une affirmation de prix). */}
          {PRICES_PUBLISHED && t.quoteFromDatabase && t.freeShippingFrom !== null ? (
            <div className="border-b border-forest/10 bg-forest-tint/50 px-6 py-4">
              <p className="text-2xs text-forest">
                {t.missingForFree > 0 ? (
                  <>
                    {tr("Plus que", "يتبقى")} <strong className="tnum">{formatPrice(t.missingForFree, locale)}</strong>{" "}
                    {tr("pour la livraison offerte", "للاستفادة من التوصيل المجاني")}
                  </>
                ) : (
                  <>{tr("Livraison offerte débloquée ✦", "التوصيل مجاني")}</>
                )}
              </p>
              <div className="mt-2.5 h-px w-full bg-forest/15">
                <div
                  className="h-px bg-gold transition-[width] duration-1000 ease-[var(--ease-expo)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="border-b border-forest/10 bg-forest-tint/50 px-6 py-4">
              <p className="text-2xs text-forest">
                {tr("Nous confirmons le montant de votre commande sur WhatsApp.", "يمكنك الاستفسار عن مبلغ الطلب عبر واتساب.")}
              </p>
            </div>
          )}

          <ul className="divide-y divide-forest/8">
            {t.items.map(({ line, product: p }) => (
              <li key={p.slug} className="flex gap-4 px-6 py-5">
                <Link
                  href={localePath(locale, `/parfum/${p.slug}`)}
                  onClick={close}
                  className="shrink-0 overflow-hidden bg-cream"
                >
                  <Image
                    src={p.images.card}
                    alt={p.name}
                    width={200}
                    height={250}
                    className="h-[6.5rem] w-[5.2rem] object-cover"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[0.65rem] uppercase tracking-[0.16em] text-gold-dark">
                        {p.house.replace(/-/g, " ")}
                      </p>
                      <Link
                        href={localePath(locale, `/parfum/${p.slug}`)}
                        onClick={close}
                        className="mt-0.5 block truncate font-display text-[1.15rem] font-light"
                      >
                        {p.name}
                      </Link>
                      <p className="text-2xs text-muted">
                        {locale === "ar" ? (p.size ? `${p.size} مل` : "") : specLine(p)}
                      </p>
                    </div>
                    <button
                      onClick={() => remove(p.slug)}
                      aria-label={tr(`Retirer ${p.name}`, `إزالة ${p.name}`)}
                      className="shrink-0 text-faint transition-colors hover:text-danger"
                    >
                      <IconClose width={15} height={15} />
                    </button>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                    <div className="inline-flex h-8 items-center border border-forest/15">
                      <button
                        onClick={() => setQty(p.slug, line.qty - 1)}
                        aria-label={tr("Diminuer", "تقليل الكمية")}
                        className="grid h-full w-8 place-items-center text-ink-soft transition-colors hover:text-forest"
                      >
                        −
                      </button>
                      <span className="tnum w-6 text-center text-2xs">{line.qty}</span>
                      <button
                        onClick={() => setQty(p.slug, Math.min(10, line.qty + 1))}
                        aria-label={tr("Augmenter", "زيادة الكمية")}
                        className="grid h-full w-8 place-items-center text-ink-soft transition-colors hover:text-forest"
                      >
                        +
                      </button>
                    </div>
                    {PRICES_PUBLISHED && (
                      <span className={cx("tnum text-sm", p.compareAt && "text-wine")}>
                        {formatProductPrice(p.price * line.qty, locale)}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {suggestions.length > 0 && (
            <section className="mt-2 border-t border-forest/10 px-6 py-6">
              <p className="eyebrow">{tr("Cela se porte bien avec", "عطور مقترحة")}</p>
              <ul className="mt-4 space-y-3">
                {suggestions.slice(0, 2).map((p) => (
                  <li key={p.slug} className="flex items-center gap-3.5">
                    <Image
                      src={p.images.card}
                      alt=""
                      width={120}
                      height={150}
                      className="h-14 w-12 shrink-0 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        href={localePath(locale, `/parfum/${p.slug}`)}
                        onClick={close}
                        className="block truncate text-sm text-forest-deep link-underline"
                      >
                        {p.name}
                      </Link>
                      {PRICES_PUBLISHED && (
                        <span className="tnum text-2xs text-muted">{formatProductPrice(p.price)}</span>
                      )}
                    </div>
                    <button
                      onClick={() => add(p.slug)}
                      className="shrink-0 border border-forest/20 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-cream"
                    >
                      {tr("Ajouter", "أضف")}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </Drawer>
  );
}
