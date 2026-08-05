"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { getLocaleFromPathname } from "@/lib/locale";
import { term, terms } from "@/lib/i18n/scent";
import { translations } from "@/lib/translation";
import { Meter } from "@/components/ui/primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

const TIERS = [
  {
    key: "top" as const,
    label: "top" as const,
    hint: "topHint" as const,
    tint: "var(--color-gold-light)",
  },
  {
    key: "heart" as const,
    label: "heart" as const,
    hint: "heartHint" as const,
    tint: "var(--color-sage)",
  },
  {
    key: "base" as const,
    label: "base" as const,
    hint: "baseHint" as const,
    tint: "var(--color-forest-soft)",
  },
];

export function NotesPyramid({ product: p }: { product: Product }) {
  const locale = getLocaleFromPathname(usePathname());
  const l = translations.scent;

  return (
    <div className="space-y-8">
      {TIERS.map((t, i) => (
        <motion.div
          key={t.key}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
          className="relative ps-7"
        >
          <span
            aria-hidden
            className="absolute start-0 top-[0.45rem] size-2.5 rotate-45"
            style={{ background: t.tint }}
          />
          {i < TIERS.length - 1 && (
            <span
              aria-hidden
              className="absolute bottom-[-1.6rem] start-[0.32rem] top-6 w-px bg-forest/12"
            />
          )}
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h3 className="font-display text-[1.3rem] font-light">{l[t.label][locale]}</h3>
            <span className="text-2xs text-faint">{l[t.hint][locale]}</span>
          </div>
          <p className="mt-2 text-base leading-relaxed text-ink-soft">
            {terms("note", p.notes[t.key], locale).join(" · ")}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

export function ScentProfile({ product: p }: { product: Product }) {
  const locale = getLocaleFromPathname(usePathname());
  const l = translations.product;

  const rows = [
    {
      label: l.intensity[locale],
      value: p.intensity,
      hint:
        p.intensity >= 9
          ? l.intensityHint.marked[locale]
          : p.intensity >= 7
            ? l.intensityHint.assertive[locale]
            : l.intensityHint.moderate[locale],
    },
    {
      label: l.longevity[locale],
      value: p.longevity,
      hint:
        p.longevity >= 9
          ? l.longevityHint.long[locale]
          : p.longevity >= 7
            ? l.longevityHint.medium[locale]
            : l.longevityHint.short[locale],
    },
    {
      label: l.projection[locale],
      value: p.sillage,
      hint:
        p.sillage >= 9
          ? l.projectionHint.strong[locale]
          : p.sillage >= 7
            ? l.projectionHint.medium[locale]
            : l.projectionHint.close[locale],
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
  const locale = getLocaleFromPathname(usePathname());
  const l = translations.product;

  const houseName = p.house
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const facts: [string, string][] = [
    [l.family[locale], term("family", p.familyLabel, locale)],
    [l.concentration[locale], term("concentration", p.concentrationLabel, locale)],
    [l.volume[locale], `${p.size} ml`],
    [l.seasonsLabel[locale], terms("season", p.seasons, locale).join("، ")],
    [l.occasionsLabel[locale], terms("occasion", p.occasions, locale).join("، ")],
    [l.houseLabel[locale], houseName],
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
