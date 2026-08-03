"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getProduct } from "@/lib/catalog";
import { useCart, useUI, useWishlist } from "@/lib/store";
import { cx, formatPrice, genderLabel } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Quantity } from "@/components/ui/Field";
import { IconHeart } from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Overlay";
import { Badge, Meter, Price, Rating } from "@/components/ui/primitives";

export function QuickView() {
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
              <span className="absolute left-4 top-4 bg-wine px-2.5 py-1.5 text-[0.6rem] uppercase tracking-[0.14em] text-cream">
                Offre limitée
              </span>
            )}
          </div>

          <div className="flex flex-col gap-5 p-7 sm:p-10">
            <div>
              <p className="eyebrow">{p.house.replace(/-/g, " ")}</p>
              <h2 className="mt-2.5 text-d4">{p.name}</h2>
              <p className="mt-2 text-sm text-muted">
                {p.familyLabel} · {genderLabel(p.gender)} · {p.concentrationLabel} · {p.size} ml
              </p>
            </div>

            <Rating value={p.rating} count={p.reviewCount} />

            <Price value={p.price} compareAt={p.compareAt} size="lg" />

            <p className="text-sm leading-relaxed text-ink-soft">{p.familyDesc}</p>

            {p.inspiredBy && (
              <p className="border-l-2 border-gold/50 pl-4 text-sm italic leading-relaxed text-muted">
                Dans l&apos;esprit de <strong className="not-italic font-medium text-forest">{p.inspiredBy}</strong> — {p.inspiredHouse}
              </p>
            )}

            <div className="grid grid-cols-3 gap-4 border-y border-forest/10 py-5">
              <Meter label="Intensité" value={p.intensity} />
              <Meter label="Tenue" value={p.longevity} />
              <Meter label="Sillage" value={p.sillage} />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {p.seasons.map((s) => (
                <Badge key={s} tone="sage">
                  {s}
                </Badge>
              ))}
              {p.occasions.slice(0, 2).map((o) => (
                <Badge key={o}>{o}</Badge>
              ))}
            </div>

            <div className="mt-auto space-y-3 pt-2">
              {p.status === "soon" ? (
                <ButtonLink href={`/parfum/${p.slug}`} block size="lg" onClick={close}>
                  Être averti de son arrivée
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
                        title: "Ajouté au panier",
                        body: `${p.name} · ${qty} × ${p.size} ml`,
                        image: p.images.card,
                      });
                      close();
                      openCart();
                    }}
                  >
                    Ajouter — {formatPrice(p.price * qty)}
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
                  {wishlisted ? "Dans vos favoris" : "Ajouter aux favoris"}
                </button>
                <Link
                  href={`/parfum/${p.slug}`}
                  onClick={close}
                  className="text-2xs uppercase tracking-[0.14em] text-gold-dark link-underline"
                >
                  Fiche complète →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
