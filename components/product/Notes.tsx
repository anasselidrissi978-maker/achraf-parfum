"use client";

import { motion } from "motion/react";
import type { Product } from "@/lib/types";
import { Meter } from "@/components/ui/primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

const TIERS = [
  {
    key: "top" as const,
    label: "Notes de tête",
    hint: "Les 15 premières minutes",
    tint: "var(--color-gold-light)",
  },
  {
    key: "heart" as const,
    label: "Notes de cœur",
    hint: "De 1 à 4 heures",
    tint: "var(--color-sage)",
  },
  {
    key: "base" as const,
    label: "Notes de fond",
    hint: "Jusqu'à la fin du sillage",
    tint: "var(--color-forest-soft)",
  },
];

export function NotesPyramid({ product: p }: { product: Product }) {
  return (
    <div className="space-y-8">
      {TIERS.map((t, i) => (
        <motion.div
          key={t.key}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
          className="relative pl-7"
        >
          <span
            aria-hidden
            className="absolute left-0 top-[0.45rem] size-2.5 rotate-45"
            style={{ background: t.tint }}
          />
          {i < TIERS.length - 1 && (
            <span
              aria-hidden
              className="absolute bottom-[-1.6rem] left-[0.32rem] top-6 w-px bg-forest/12"
            />
          )}
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h3 className="font-display text-[1.3rem] font-light">{t.label}</h3>
            <span className="text-2xs text-faint">{t.hint}</span>
          </div>
          <p className="mt-2 text-base leading-relaxed text-ink-soft">
            {p.notes[t.key].join(" · ")}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

export function ScentProfile({ product: p }: { product: Product }) {
  const rows = [
    {
      label: "Intensité",
      value: p.intensity,
      hint: p.intensity >= 9 ? "Très marquée" : p.intensity >= 7 ? "Affirmée" : "Mesurée",
    },
    {
      label: "Tenue",
      value: p.longevity,
      hint:
        p.longevity >= 9
          ? "10 h et plus"
          : p.longevity >= 7
            ? "7 à 9 heures"
            : "5 à 7 heures",
    },
    {
      label: "Projection",
      value: p.sillage,
      hint:
        p.sillage >= 9
          ? "On vous remarque"
          : p.sillage >= 7
            ? "Bras de distance"
            : "Proche de la peau",
    },
  ];

  return (
    <div className="space-y-6">
      {rows.map((r) => (
        <Meter key={r.label} label={r.label} value={r.value} hint={r.hint} />
      ))}
    </div>
  );
}

export function ScentFacts({ product: p }: { product: Product }) {
  const facts: [string, string][] = [
    ["Famille olfactive", p.familyLabel],
    ["Concentration", p.concentrationLabel],
    ["Contenance", `${p.size} ml`],
    ["Saisons", p.seasons.join(", ")],
    ["Occasions", p.occasions.join(", ")],
    ["Maison", p.house.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())],
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-5">
      {facts.map(([k, v]) => (
        <div key={k}>
          <dt className="text-2xs uppercase tracking-[0.16em] text-faint">{k}</dt>
          <dd className="mt-1 text-sm text-forest-deep">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
