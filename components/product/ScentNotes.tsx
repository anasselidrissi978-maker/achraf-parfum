"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { getLocaleFromPathname } from "@/lib/locale";
import { terms } from "@/lib/i18n/scent";
import { translations } from "@/lib/translation";

/* ------------------------------------------------------------------
   Notes olfactives — fiche produit.

   Lecture en barres dégressives, à la manière d'une pyramide olfactive :
   la largeur traduit le RANG de la matière dans son étage (la première
   citée domine l'accord), jamais une mesure chiffrée — le catalogue ne
   contient pas de dosages et on n'en invente pas.

   Les matières viennent de `product.notes` ; les libellés sont bilingues
   et les noms traduits par `lib/i18n/scent`, avec repli sur le français.
------------------------------------------------------------------- */

const EASE = [0.16, 1, 0.3, 1] as const;

const TIERS = [
  {
    key: "top",
    label: "top",
    hint: "topHint",
    /** Teinte de tête : agrumes et épices claires. */
    tint: "var(--color-gold-light)",
    ink: "var(--color-forest-deep)",
  },
  {
    key: "heart",
    label: "heart",
    hint: "heartHint",
    tint: "var(--color-sage-light)",
    ink: "var(--color-forest-deep)",
  },
  {
    key: "base",
    label: "base",
    hint: "baseHint",
    tint: "var(--color-forest-soft)",
    ink: "var(--color-cream)",
  },
] as const;

/**
 * Largeur d'une barre selon son rang dans l'étage.
 * Pas constant, pour que la dégressivité reste douce quel que soit le nombre
 * de matières (deux notes ne doivent pas produire un écart brutal).
 */
const STEP = 13;
const MIN_WIDTH = 46;
const barWidth = (index: number) => Math.max(MIN_WIDTH, 100 - index * STEP);

export function ScentNotes({ product: p }: { product: Product }) {
  const locale = getLocaleFromPathname(usePathname());
  const l = translations.scent;

  const filled = TIERS.filter((t) => p.notes?.[t.key]?.length);

  if (filled.length === 0) {
    return (
      <section
        aria-label={l.title[locale]}
        className="mt-8 border-y border-gold/30 bg-cream/35 px-5 py-6 sm:px-7"
      >
        <h2 className="text-2xs font-medium uppercase tracking-[0.24em] text-gold-dark">
          {l.title[locale]}
        </h2>
        <p className="mt-4 font-display text-[1.15rem] font-light italic text-muted">
          {l.pending[locale]}
        </p>
      </section>
    );
  }

  return (
    <section
      aria-label={l.title[locale]}
      className="mt-8 border-y border-gold/30 bg-cream/30 px-5 py-7 sm:px-7"
    >
      <h2 className="text-2xs font-medium uppercase tracking-[0.24em] text-gold-dark">
        {l.title[locale]}
      </h2>

      <div className="mt-6 space-y-7">
        {filled.map((t) => {
          const notes = terms("note", p.notes[t.key], locale);
          return (
            <div key={t.key}>
              <div className="flex flex-wrap items-baseline gap-x-2.5">
                <span
                  aria-hidden
                  className="inline-block size-2 rotate-45 shrink-0"
                  style={{ background: t.tint }}
                />
                <h3 className="font-display text-[1.15rem] font-light leading-none text-forest-deep">
                  {l[t.label][locale]}
                </h3>
                <span className="text-2xs text-faint">{l[t.hint][locale]}</span>
              </div>

              <ul className="mt-3 space-y-1.5">
                {notes.map((note, i) => (
                  <motion.li
                    key={note}
                    initial={{ opacity: 0, scaleX: 0.9 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true, margin: "-8%" }}
                    transition={{ duration: 0.7, delay: i * 0.07, ease: EASE }}
                    className="origin-[left_center] rounded-e-sm px-3.5 py-2 text-sm leading-none rtl:origin-[right_center]"
                    style={{
                      width: `${barWidth(i)}%`,
                      background: t.tint,
                      color: t.ink,
                    }}
                  >
                    {note}
                  </motion.li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
