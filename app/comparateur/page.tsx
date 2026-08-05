"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getProducts } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { useCart, useCompare, useUI } from "@/lib/store";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { cx, formatPrice, genderLabel } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { IconClose, IconScale } from "@/components/ui/Icons";
import { Breadcrumbs, EmptyState } from "@/components/ui/misc";
import { Rating } from "@/components/ui/primitives";

type Row = {
  label: string;
  render: (p: ReturnType<typeof getProducts>[number]) => React.ReactNode;
  highlight?: "min" | "max";
  value?: (p: ReturnType<typeof getProducts>[number]) => number;
};

const ROWS: Row[] = [
  { label: "Maison", render: (p) => p.house.replace(/-/g, " ") },
  { label: "Famille olfactive", render: (p) => p.familyLabel },
  { label: "Genre", render: (p) => genderLabel(p.gender) },
  { label: "Concentration", render: (p) => p.concentrationLabel },
  { label: "Contenance", render: (p) => `${p.size} ml` },
  ...(PRICES_PUBLISHED
    ? ([
        {
          label: "Prix",
          render: (p) => (
            <span className={cx("tnum", p.compareAt && "text-wine")}>
              {formatPrice(p.price)}
            </span>
          ),
          highlight: "min",
          value: (p) => p.price,
        },
        {
          label: "Prix au ml",
          render: (p) => (
            <span className="tnum">{formatPrice(Math.round(p.price / p.size))}</span>
          ),
          highlight: "min",
          value: (p) => p.price / p.size,
        },
      ] as Row[])
    : []),
  {
    label: "Note",
    render: (p) => <Rating value={p.rating} count={p.reviewCount} />,
    highlight: "max",
    value: (p) => p.rating,
  },
  { label: "Intensité", render: (p) => `${p.intensity}/10`, highlight: "max", value: (p) => p.intensity },
  { label: "Tenue", render: (p) => `${p.longevity}/10`, highlight: "max", value: (p) => p.longevity },
  { label: "Projection", render: (p) => `${p.sillage}/10`, highlight: "max", value: (p) => p.sillage },
  { label: "Saisons", render: (p) => p.seasons.join(", ") },
  { label: "Occasions", render: (p) => p.occasions.join(", ") },
  { label: "Notes de tête", render: (p) => p.notes.top.join(", ") },
  { label: "Notes de cœur", render: (p) => p.notes.heart.join(", ") },
  { label: "Notes de fond", render: (p) => p.notes.base.join(", ") },
  {
    label: "Référence olfactive",
    render: (p) =>
      p.inspiredBy ? (
        <span className="italic">
          {p.inspiredBy}
          <span className="not-italic text-faint"> · {p.inspiredHouse}</span>
        </span>
      ) : (
        <span className="text-faint">Création originale</span>
      ),
  },
  {
    label: "Disponibilité",
    render: (p) =>
      p.status === "in" ? (
        <span className="text-success">En stock</span>
      ) : p.status === "low" ? (
        <span className="text-wine">Dernières pièces</span>
      ) : (
        <span className="text-gold-dark">Bientôt</span>
      ),
  },
];

export default function ComparateurPage() {
  const locale = getLocaleFromPathname(usePathname());
  const slugs = useCompare((s) => s.slugs);
  const remove = useCompare((s) => s.remove);
  const clear = useCompare((s) => s.clear);
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const toast = useUI((s) => s.toast);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const items = mounted ? getProducts(slugs) : [];

  return (
    <>
      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Comparateur" }]} />
      </div>

      <section className="shell pb-24 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Décider sereinement</p>
            <h1 className="mt-3 text-d2">
              Le <span className="display-italic text-gold-dark">comparateur</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-muted">
              Jusqu&apos;à trois parfums côte à côte. Les meilleures valeurs de chaque
              ligne sont mises en évidence.
            </p>
          </div>
          {items.length > 0 && (
            <Button variant="ghost" onClick={clear}>
              Tout retirer
            </Button>
          )}
        </div>

        {!mounted ? (
          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton ratio-bottle" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={<IconScale width={40} height={40} strokeWidth={0.8} />}
            title="Aucun parfum à comparer"
            body="Ajoutez des parfums depuis la boutique en cliquant sur l'icône balance de chaque fiche."
            action={<ButtonLink href={localePath(locale, "/boutique")}>Parcourir la boutique</ButtonLink>}
          />
        ) : (
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[44rem] border-collapse">
              <caption className="sr-only">
                Comparaison de {items.length} parfums
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="w-40 align-bottom" />
                  {items.map((p) => (
                    <th key={p.slug} scope="col" className="p-3 align-bottom text-left">
                      <div className="relative">
                        <button
                          onClick={() => remove(p.slug)}
                          aria-label={`Retirer ${p.name}`}
                          className="absolute right-1 top-1 z-10 grid size-8 place-items-center bg-paper/90 text-ink-soft backdrop-blur-sm transition-colors hover:text-danger"
                        >
                          <IconClose width={15} height={15} />
                        </button>
                        <Link href={localePath(locale, `/parfum/${p.slug}`)} className="group block overflow-hidden bg-cream">
                          <Image
                            src={p.images.card}
                            alt={p.name}
                            width={400}
                            height={500}
                            className="ratio-bottle w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-105"
                          />
                        </Link>
                        <p className="mt-3 text-[0.65rem] uppercase tracking-[0.16em] text-gold-dark">
                          {p.house.replace(/-/g, " ")}
                        </p>
                        <Link
                          href={localePath(locale, `/parfum/${p.slug}`)}
                          className="mt-1 block font-display text-[1.35rem] font-light leading-tight text-forest-deep link-underline"
                        >
                          {p.name}
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => {
                  let best: number | null = null;
                  if (row.highlight && row.value) {
                    const vals = items.map(row.value);
                    best = row.highlight === "min" ? Math.min(...vals) : Math.max(...vals);
                  }
                  return (
                    <tr key={row.label} className="border-t border-forest/10">
                      <th
                        scope="row"
                        className="py-4 pr-4 text-left align-top text-2xs font-medium uppercase tracking-[0.14em] text-muted"
                      >
                        {row.label}
                      </th>
                      {items.map((p) => {
                        const isBest =
                          best !== null && row.value && Math.abs(row.value(p) - best) < 1e-9;
                        return (
                          <td
                            key={p.slug}
                            className={cx(
                              "p-3 align-top text-sm text-ink-soft",
                              isBest && "bg-gold-pale/40 font-medium text-forest-deep",
                            )}
                          >
                            {row.render(p)}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
                <tr className="border-t border-forest/10">
                  <th scope="row" className="py-6 pr-4" />
                  {items.map((p) => (
                    <td key={p.slug} className="p-3 align-top">
                      <Button
                        block
                        size="sm"
                        disabled={p.status === "soon"}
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
                        {p.status === "soon" ? "Bientôt" : "Ajouter"}
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
