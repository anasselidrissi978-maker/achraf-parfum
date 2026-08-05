"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/lib/types";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { discountPct } from "@/lib/catalog";
import { CONTACT, SITE } from "@/lib/nav";
import { useAlerts, useCart, useCompare, useRecent, useUI, useWishlist } from "@/lib/store";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { cx, formatPrice, genderLabel } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Quantity } from "@/components/ui/Field";
import { ScentNotes } from "@/components/product/ScentNotes";
import {
  IconBag,
  IconCheck,
  IconClock,
  IconHeart,
  IconScale,
  IconShield,
  IconTruck,
  IconWhatsapp,
} from "@/components/ui/Icons";
import { Price, Rating } from "@/components/ui/primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

export function BuyBox({ product: p }: { product: Product }) {
  const locale = getLocaleFromPathname(usePathname());
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const toast = useUI((s) => s.toast);
  const wished = useWishlist((s) => s.slugs.includes(p.slug));
  const toggleWish = useWishlist((s) => s.toggle);
  const compared = useCompare((s) => s.slugs.includes(p.slug));
  const toggleCompare = useCompare((s) => s.toggle);
  const pushRecent = useRecent((s) => s.push);
  const subscribed = useAlerts((s) => s.slugs.includes(p.slug));
  const subscribe = useAlerts((s) => s.subscribe);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    pushRecent(p.slug);
  }, [p.slug, pushRecent]);

  const soon = p.status === "soon";
  const off = discountPct(p);

  const handleAdd = () => {
    add(p.slug, qty);
    toast({
      title: "Ajouté au panier",
      body: `${p.name} · ${qty} × ${p.size} ml`,
      image: p.images.card,
      href: "/panier",
    });
    openCart();
  };

  return (
    <div>
      {/* Maison */}
      <Link
        href={localePath(locale, `/maisons/${p.house}`)}
        className="text-2xs uppercase tracking-[0.22em] text-gold-dark link-underline"
      >
        {p.house.replace(/-/g, " ")}
      </Link>

      <h1 className="mt-3 text-d3">{p.name}</h1>

      <p className="mt-3 text-sm text-muted">
        {p.concentrationLabel} · {genderLabel(p.gender)} · {p.size} ml
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <Rating value={p.rating} count={p.reviewCount} />
        {p.isBestSeller && (
          <span className="text-2xs uppercase tracking-[0.14em] text-gold-dark">
            ✦ Meilleure vente
          </span>
        )}
      </div>

      {/* Référence olfactive */}
      {p.inspiredBy && (
        <div className="mt-7 border-l-2 border-gold/45 bg-gold-pale/45 px-5 py-4">
          <p className="text-2xs uppercase tracking-[0.16em] text-gold-dark">
            Référence olfactive
          </p>
          <p className="mt-2 font-display text-[1.35rem] font-light leading-snug text-forest-deep">
            Dans l&apos;esprit de{" "}
            <em className="not-italic text-gold-dark">{p.inspiredBy}</em>
          </p>
          <p className="mt-1 text-sm text-muted">
            {p.inspiredHouse}
            {p.inspiredSlug && (
              <>
                {" — "}
                <Link
                  href={localePath(locale, `/inspirations/${p.inspiredSlug}`)}
                  className="text-forest link-underline"
                >
                  voir toutes nos interprétations
                </Link>
              </>
            )}
          </p>
          <p className="mt-3 text-2xs leading-relaxed text-muted">
            Création originale de {p.house.replace(/-/g, " ")}. Nous indiquons la
            référence à titre d&apos;orientation olfactive : l&apos;accord principal est
            proche, l&apos;évolution sur peau diffère.
          </p>
        </div>
      )}

      {/* Notes olfactives — entre la référence olfactive et le prix */}
      <ScentNotes product={p} />

      {/* Prix */}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Price value={p.price} compareAt={p.compareAt} size="lg" />
        {off > 0 && (
          <span className="bg-wine px-2.5 py-1 text-2xs font-medium uppercase tracking-[0.14em] text-cream">
            −{off} %
          </span>
        )}
      </div>
      <p className="mt-1.5 text-2xs text-faint">
        {PRICES_PUBLISHED ? (
          <span className="tnum">
            Soit {formatPrice(Math.round(p.price / p.size))} le millilitre · TTC
          </span>
        ) : (
          <>Tarif communiqué sur WhatsApp · {p.size} ml</>
        )}
      </p>

      {/* Stock */}
      <div className="mt-6">
        {soon ? (
          <p className="inline-flex items-center gap-2 text-sm text-gold-dark">
            <IconClock width={16} height={16} />
            Arrivage attendu sous 2 à 3 semaines
          </p>
        ) : p.status === "low" ? (
          <div>
            <p className="inline-flex items-center gap-2 text-sm text-wine">
              <span className="size-1.5 animate-breathe rounded-pill bg-wine" />
              Plus que {p.stock} flacons disponibles
            </p>
            <div className="mt-2.5 h-px w-48 bg-forest/12">
              <div className="h-px bg-wine" style={{ width: `${(p.stock / 18) * 100}%` }} />
            </div>
          </div>
        ) : (
          <p className="inline-flex items-center gap-2 text-sm text-success">
            <IconCheck width={15} height={15} />
            En stock — expédié sous 24 h
          </p>
        )}
      </div>

      {/* Achat */}
      <div className="mt-8">
        {soon ? (
          <div className="space-y-3">
            <Button
              block
              size="lg"
              variant={subscribed ? "outline" : "solid"}
              disabled={subscribed}
              onClick={() => {
                subscribe(p.slug);
                toast({
                  title: "Vous serez prévenu",
                  body: `Nous vous écrivons dès l'arrivée de ${p.name}.`,
                  tone: "success",
                });
              }}
            >
              {subscribed ? "Vous êtes sur la liste ✓" : "Être averti de l'arrivée"}
            </Button>
            <a
              href={`${CONTACT.whatsapp}?text=${encodeURIComponent(`Bonjour, je souhaite être prévenu·e de l'arrivée de ${p.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2.5 border border-forest/25 text-2xs uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              <IconWhatsapp width={16} height={16} />
              Alerte WhatsApp
            </a>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            <Quantity value={qty} onChange={setQty} />
            <Button
              size="lg"
              className="min-w-[14rem] flex-1"
              iconLeft={<IconBag width={16} height={16} />}
              onClick={handleAdd}
            >
              Ajouter au panier
            </Button>
          </div>
        )}

        <div className="mt-3 flex gap-3">
          <button
            onClick={() => toggleWish(p.slug)}
            className={cx(
              "inline-flex h-11 flex-1 items-center justify-center gap-2 border text-2xs uppercase tracking-[0.14em] transition-colors duration-400",
              mounted && wished
                ? "border-wine/40 bg-wine/6 text-wine"
                : "border-forest/18 text-ink-soft hover:border-forest hover:text-forest",
            )}
          >
            <IconHeart width={15} height={15} filled={mounted && wished} />
            {mounted && wished ? "Dans vos favoris" : "Ajouter aux favoris"}
          </button>
          <button
            onClick={() => toggleCompare(p.slug)}
            className={cx(
              "inline-flex h-11 items-center justify-center gap-2 border px-4 text-2xs uppercase tracking-[0.14em] transition-colors duration-400",
              mounted && compared
                ? "border-gold bg-gold-pale/60 text-gold-dark"
                : "border-forest/18 text-ink-soft hover:border-forest hover:text-forest",
            )}
          >
            <IconScale width={15} height={15} />
            Comparer
          </button>
        </div>
      </div>

      {/* Réassurance */}
      <ul className="mt-8 space-y-3 border-t border-forest/10 pt-7 text-sm">
        <li className="flex items-start gap-3">
          <IconTruck width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
          <span className="text-muted">
            Livraison partout au Maroc, ou retrait en magasin — Casablanca, Oulfa.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <IconShield width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
          <span className="text-muted">
            Authenticité garantie · Paiement à la livraison accepté · Retour sous 14 jours
            si le flacon est scellé.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <IconWhatsapp width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
          <span className="text-muted">
            Un doute&nbsp;?{" "}
            <a
              href={`${CONTACT.whatsapp}?text=${encodeURIComponent(`Bonjour, une question sur ${p.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest link-underline"
            >
              Écrivez-nous sur WhatsApp
            </a>{" "}
            — réponse sous une heure en journée.
          </span>
        </li>
      </ul>
    </div>
  );
}

/* ------------------------- Barre d'achat collante ------------------------- */

export function StickyBuy({ product: p }: { product: Product }) {
  const [show, setShow] = useState(false);
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const toast = useUI((s) => s.toast);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 760);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const soon = p.status === "soon";

  return (
    <>
      <div ref={sentinel} />
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="fixed inset-x-0 bottom-0 z-70 border-t border-forest/12 bg-ivory/96 backdrop-blur-xl"
          >
            <div className="shell flex items-center gap-4 py-3">
              <Image
                src={p.images.card}
                alt=""
                width={100}
                height={125}
                className="hidden h-14 w-11 object-cover sm:block"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[1.15rem] font-light leading-tight text-forest-deep">
                  {p.name}
                </p>
                <p className="truncate text-2xs text-muted">
                  {p.concentrationLabel} · {p.size} ml
                </p>
              </div>
              <Price value={p.price} compareAt={p.compareAt} className="shrink-0 max-sm:hidden" />
              <Button
                size="md"
                className="shrink-0"
                onClick={() => {
                  if (soon) {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    return;
                  }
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
                {soon ? "Être averti" : "Ajouter"}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
