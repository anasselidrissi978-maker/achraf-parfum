"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { houses, productsByHouse } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { cx } from "@/lib/utils";
import { IconArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Visuel représentatif de chaque maison (premier produit à fort contraste). */
const COVER: Record<string, string> = {
  ibraq: "/img/ibraq/french-tobacco.png",
  riiffs: "/img/products/prive-noir/hero.jpg",
  nusuk: "/img/products/ateeq/hero.jpg",
  "riviera-de-milan": "/img/products/portofino-noir/hero.jpg",
  "gulf-orchid": "/img/products/hulm/hero.jpg",
  asrar: "/img/products/prive-noir/hero.jpg",
};

export function Houses() {
  const locale = getLocaleFromPathname(usePathname());
  const [active, setActive] = useState(0);
  const house = houses[active];
  const count = productsByHouse(house.slug).length;

  return (
    <section className="relative overflow-hidden bg-forest-deep">
      {/* Fond ambiant */}
      <AnimatePresence mode="wait">
        <motion.div
          key={house.slug}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 0.22, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="absolute inset-0"
        >
          <Image
            src={COVER[house.slug] ?? COVER.riiffs}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-linear-to-r from-forest-deep via-forest-deep/85 to-forest-deep/40" />

      <div className="shell relative section">
        <Reveal>
          <p className="eyebrow text-gold-light">Nos maisons</p>
          <h2 className="mt-4 max-w-3xl text-d2 text-cream">
            Cinq maisons,{" "}
            <span className="display-italic text-gold-light">une même exigence</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/62">
            Nous ne référençons pas des marques : nous choisissons des maisons. Chacune a
            sa grammaire, ses matières de prédilection, sa manière de tenir sur la peau.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
          {/* Sélecteur */}
          <ul className="flex gap-6 overflow-x-auto pb-2 no-scrollbar lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
            {houses.map((h, i) => (
              <li key={h.slug} className="shrink-0 lg:shrink lg:border-b lg:border-cream/10">
                <button
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-current={i === active}
                  className="group flex w-full items-baseline justify-between gap-4 py-2 text-left lg:py-5"
                >
                  <span
                    className={cx(
                      "font-display text-[1.6rem] font-light tracking-wide transition-colors duration-500 lg:text-[2rem]",
                      i === active ? "text-gold-light" : "text-cream/45 group-hover:text-cream/75",
                    )}
                  >
                    {h.name}
                  </span>
                  <span
                    className={cx(
                      "hidden text-2xs tabular-nums transition-opacity duration-500 lg:block",
                      i === active ? "text-cream/50 opacity-100" : "opacity-0",
                    )}
                  >
                    {productsByHouse(h.slug).length} réf.
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* Détail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={house.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="max-w-2xl"
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-2xs uppercase tracking-[0.18em] text-cream/45">
                <span>{house.origin}</span>
                <span className="size-1 rotate-45 bg-gold" />
                <span>Depuis {house.founded}</span>
                <span className="size-1 rotate-45 bg-gold" />
                <span>{count} parfums</span>
              </div>

              <p className="mt-6 font-display text-[1.75rem] font-light italic leading-snug text-gold-light">
                « {house.tagline} »
              </p>

              <p className="mt-6 text-base leading-relaxed text-cream/65">{house.story}</p>

              <p className="mt-6 border-l border-gold/40 pl-5 text-sm leading-relaxed text-cream/50">
                <strong className="font-medium text-cream/80">Signature — </strong>
                {house.signature}
              </p>

              <Link
                href={localePath(locale, `/maisons/${house.slug}`)}
                className="group mt-9 inline-flex items-center gap-3 border border-gold/45 px-7 py-3.5 text-2xs uppercase tracking-[0.2em] text-gold-light transition-colors duration-500 hover:bg-gold hover:text-forest-deep"
              >
                Entrer dans l&apos;univers {house.name}
                <IconArrowRight
                  width={15}
                  height={15}
                  className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
