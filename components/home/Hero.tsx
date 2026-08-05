"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Crown } from "@/components/ui/Logo";
import { ScrollCue } from "@/components/ui/misc";
import { TextReveal } from "@/components/ui/Reveal";
import { getLocaleFromPathname, localePath, type Locale } from "@/lib/locale";
import { translations } from "@/lib/translation";
import { term } from "@/lib/i18n/scent";
import { cx } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Langue d'accompagnement : le slogan s'affiche toujours dans les deux écritures. */
const other = (locale: Locale): Locale => (locale === "fr" ? "ar" : "fr");

export function Hero({ product }: { product: Product }) {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const alt = other(locale);
  const rtl = locale === "ar";

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative grid grid-cols-1 overflow-hidden bg-forest-deep text-cream lg:grid-cols-[1fr_1.02fr]"
    >
      {/* Halo doré discret */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 start-[-10%] size-[38rem] rounded-full bg-gold/8 blur-[120px]"
      />

      {/* ---------------------------------------------------------------
          Colonne texte
      --------------------------------------------------------------- */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 flex flex-col justify-center px-[var(--spacing-gutter)] py-20 text-start lg:py-32"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          <Crown className="h-6 text-gold" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          className="eyebrow mt-8 text-gold-light"
        >
          {translations.hero.subtitle[locale]}
        </motion.p>

        <h1 className="mt-7 text-d2 leading-[0.98] text-cream">
          <TextReveal
            delay={0.35}
            lines={translations.hero.tagline[locale]
              .split("…")
              .map((piece, index) => (
                <span key={index}>
                  {piece.trim()}
                  {index === 0 ? "…" : ""}
                </span>
              ))}
          />
        </h1>

        {/* Le slogan dans l'autre langue — la maison parle les deux */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.85 }}
          lang={alt}
          dir={alt === "ar" ? "rtl" : "ltr"}
          /* `text-end` est relatif au `dir` de CE bloc (l'autre langue) :
             il le ramène donc du côté « début » de la page. */
          className="mt-5 font-display text-d5 font-light leading-snug text-end text-gold-light/75"
        >
          {translations.hero.tagline[alt]}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-10 max-w-md"
        >
          <div className="rule-gold w-24" />
          <p className="mt-8 text-lg leading-relaxed text-cream/75">
            {translations.hero.description[locale]}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: EASE }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <ButtonLink
            href={localePath(locale, "/boutique")}
            size="lg"
            variant="gold"
            icon={<IconArrowRight width={16} height={16} />}
          >
            {translations.hero.primaryCta[locale]}
          </ButtonLink>
          <ButtonLink
            href={localePath(locale, "/boutique?tri=populaire")}
            size="lg"
            variant="outlineLight"
          >
            {translations.hero.secondaryCta[locale]}
          </ButtonLink>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-16 hidden text-cream/45 lg:block"
        >
          <ScrollCue label={translations.hero.scroll[locale]} />
        </motion.div>
      </motion.div>

      {/* ---------------------------------------------------------------
          Visuel — une seule image, plein cadre.

          Un unique packshot sombre du catalogue, recouvert de dégradés qui
          le fondent dans le vert de la maison. Pas de grille, pas de cadres
          rapportés : le visuel se lit comme une campagne, pas comme un collage.
      --------------------------------------------------------------- */}
      <div className="relative min-h-[24rem] overflow-hidden sm:min-h-[30rem] lg:min-h-full">
        <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
          <Image
            src={product.images.hero}
            alt={`${product.name} — ${product.house.replace(/-/g, " ")}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Mise à température : le packshot se teinte du vert de la maison. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-forest-deep/35 mix-blend-multiply"
        />

        {/* Fondu vers la colonne de texte — suit le sens de lecture. */}
        <div
          aria-hidden
          className={cx(
            "pointer-events-none absolute inset-0 hidden lg:block",
            rtl
              ? "bg-linear-to-l from-forest-deep via-forest-deep/40 via-35% to-transparent"
              : "bg-linear-to-r from-forest-deep via-forest-deep/40 via-35% to-transparent",
          )}
        />

        {/* En pile (mobile / tablette), le fondu se fait par le haut. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-forest-deep via-transparent to-forest-deep/60 lg:hidden"
        />

        {/* Vignettage doux + assise sombre en pied d'image. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_50px_var(--color-forest-deep)] opacity-70"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-forest-deep/85 to-transparent"
        />

        {/* Crédit produit — discret, posé sur le dégradé. */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.35, ease: EASE }}
          className="absolute bottom-8 start-[var(--spacing-gutter)] end-[var(--spacing-gutter)] lg:bottom-12 lg:start-auto lg:end-[var(--spacing-gutter)] lg:max-w-[20rem] lg:text-end"
        >
          <p className="text-2xs uppercase tracking-[0.24em] text-gold-light/80">
            {translations.hero.selection[locale]}
          </p>
          <p className="mt-2 font-display text-[1.6rem] font-light leading-tight text-cream">
            {product.name}
          </p>
          <p className="mt-1 text-2xs capitalize text-cream/55">
            {product.house.replace(/-/g, " ")} ·{" "}
            {term("concentration", product.concentrationLabel, locale)}
          </p>
          <Link
            href={localePath(locale, `/parfum/${product.slug}`)}
            className="link-underline mt-3 inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-gold-light"
          >
            {translations.hero.discover[locale]}
            <IconArrowRight width={13} height={13} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
