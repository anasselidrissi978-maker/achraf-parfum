"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { useAlerts, useUI, useWishlist } from "@/lib/store";
import { cx, daysUntil, formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { IconCheck, IconClock, IconHeart, IconWhatsapp } from "@/components/ui/Icons";

export function ComingSoonCard({ product: p, eta }: { product: Product; eta: string }) {
  const locale = getLocaleFromPathname(usePathname());
  const days = daysUntil(eta);
  const subscribed = useAlerts((s) => s.slugs.includes(p.slug));
  const subscribe = useAlerts((s) => s.subscribe);
  const wished = useWishlist((s) => s.slugs.includes(p.slug));
  const toggleWish = useWishlist((s) => s.toggle);
  const toast = useUI((s) => s.toast);
  const [preorder, setPreorder] = useState(false);

  const arrival = new Intl.DateTimeFormat("fr-MA", {
    day: "numeric",
    month: "long",
  }).format(new Date(eta));

  /* File d'attente simulée, stable par produit. */
  const queue = 12 + (p.slug.length * 7) % 60;

  return (
    <article className="flex h-full flex-col border border-forest/12 bg-ivory">
      <Link href={localePath(locale, `/parfum/${p.slug}`)} className="group relative block overflow-hidden bg-cream">
        <Image
          src={p.images.card}
          alt={p.name}
          width={600}
          height={750}
          sizes="(max-width: 768px) 90vw, 32vw"
          className="ratio-bottle w-full object-cover grayscale-[0.35] transition-all duration-[1.5s] ease-[var(--ease-expo)] group-hover:scale-[1.05] group-hover:grayscale-0"
        />
        <span className="absolute inset-x-0 top-0 bg-forest-deep/78 px-4 py-2.5 text-center text-2xs font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-sm">
          Arrivée estimée · {arrival}
        </span>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWish(p.slug);
          }}
          aria-label={wished ? "Retirer des favoris" : "Ajouter aux favoris"}
          className={cx(
            "absolute right-3 top-14 grid size-9 place-items-center bg-paper/92 backdrop-blur-sm transition-colors",
            wished ? "text-wine" : "text-forest-deep hover:text-wine",
          )}
        >
          <IconHeart width={16} height={16} filled={wished} />
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.65rem] uppercase tracking-[0.18em] text-gold-dark">
          {p.house.replace(/-/g, " ")}
        </p>
        <h3 className="mt-1.5 font-display text-[1.45rem] font-light leading-tight">
          <Link href={localePath(locale, `/parfum/${p.slug}`)} className="link-underline">
            {p.name}
          </Link>
        </h3>
        <p className="mt-1 text-2xs text-muted">
          {p.familyLabel} · {p.concentrationLabel} · {p.size} ml
        </p>

        {p.inspiredBy && (
          <p className="mt-2 text-2xs italic text-faint">
            dans l&apos;esprit de {p.inspiredBy}
          </p>
        )}

        {/* Compte à rebours */}
        <div className="mt-5 flex items-center gap-2.5 text-sm text-forest">
          <IconClock width={16} height={16} className="text-gold-dark" />
          <span className="tnum">
            {days === 0 ? "Arrivée imminente" : `Dans ${days} jour${days > 1 ? "s" : ""}`}
          </span>
        </div>

        <div className="mt-3 h-px w-full bg-forest/12">
          <div
            className="h-px bg-gold transition-[width] duration-1000 ease-[var(--ease-expo)]"
            style={{ width: `${Math.max(6, 100 - (days / 45) * 100)}%` }}
          />
        </div>

        <p className="mt-3 tnum text-2xs text-faint">
          {queue} personnes sur la liste d&apos;attente
        </p>

        <p className="tnum mt-5 text-lg text-forest">{formatPrice(p.price)}</p>

        {/* Actions */}
        <div className="mt-auto space-y-2.5 pt-6">
          <Button
            block
            size="sm"
            variant={preorder ? "outline" : "solid"}
            disabled={preorder}
            onClick={() => {
              setPreorder(true);
              toast({
                title: "Précommande enregistrée",
                body: `${p.name} vous sera réservé à l'arrivée.`,
                image: p.images.card,
                tone: "success",
              });
            }}
          >
            {preorder ? "Précommandé ✓" : "Précommander"}
          </Button>

          <button
            onClick={() => {
              subscribe(p.slug);
              toast({
                title: "Alerte activée",
                body: `Nous vous prévenons dès l'arrivée de ${p.name}.`,
                tone: "success",
              });
            }}
            disabled={subscribed}
            className={cx(
              "flex h-9 w-full items-center justify-center gap-2 border text-2xs uppercase tracking-[0.14em] transition-colors duration-400",
              subscribed
                ? "border-success/35 bg-success/6 text-success"
                : "border-forest/18 text-ink-soft hover:border-forest hover:text-forest",
            )}
          >
            {subscribed ? (
              <>
                <IconCheck width={14} height={14} /> Vous serez averti
              </>
            ) : (
              "Être averti"
            )}
          </button>

          <a
            href={`${CONTACT.whatsapp}?text=${encodeURIComponent(`Bonjour, réservez-moi ${p.name} dès son arrivée.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-full items-center justify-center gap-2 border border-forest/18 text-2xs uppercase tracking-[0.14em] text-ink-soft transition-colors duration-400 hover:border-forest hover:bg-forest hover:text-cream"
          >
            <IconWhatsapp width={14} height={14} />
            Réserver sur WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
