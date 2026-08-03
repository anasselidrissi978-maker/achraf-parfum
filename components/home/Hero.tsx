"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Crown } from "@/components/ui/Logo";
import { ScrollCue } from "@/components/ui/misc";
import { TextReveal } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative grid min-h-[calc(100dvh-5.5rem)] grid-cols-1 overflow-hidden bg-ivory lg:min-h-[calc(100dvh-6.5rem)] lg:grid-cols-[1fr_1.05fr]"
    >
      {/* Colonne texte */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 flex flex-col justify-center px-[var(--spacing-gutter)] py-16 lg:py-24"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          <Crown className="h-5" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          className="eyebrow mt-7"
        >
          Luxe · Élégance · Raffinement
        </motion.p>

        <h1 className="mt-6 text-d1 leading-[0.94]">
          <TextReveal
            delay={0.35}
            lines={[
              <span key="1">Votre parfum,</span>,
              <span key="2">la couronne</span>,
              <span key="3">
                de votre{" "}
                <span className="display-italic text-gold-dark">élégance</span>
              </span>,
            ]}
          />
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.95 }}
          className="mt-9 max-w-md"
        >
          <div className="rule-gold w-24" />
          <p className="mt-7 text-lg leading-relaxed text-muted">
            Une maison casablancaise qui sélectionne, éprouve et défend des fragrances
            de haute tenue — issues des plus belles maisons orientales.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.15, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <ButtonLink href="/boutique" size="lg" icon={<IconArrowRight width={16} height={16} />}>
            Découvrir nos parfums
          </ButtonLink>
          <ButtonLink href="/quiz" size="lg" variant="outline">
            Trouver mon parfum
          </ButtonLink>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-14 hidden text-forest-deep/70 lg:block"
        >
          <ScrollCue />
        </motion.div>
      </motion.div>

      {/* Colonne image */}
      <div className="relative min-h-[62vh] overflow-hidden lg:min-h-full">
        <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
          <Image
            src="/img/products/goodness-oud-roses/hero.jpg"
            alt="Flacon Goodness Oud Blanc de la maison RiiFFS, entouré de fleurs blanches"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
        </motion.div>

        {/* Fondu vers l'ivoire côté gauche */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-ivory to-transparent lg:w-40" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-ivory/70 to-transparent lg:hidden" />

        {/* Vignette produit */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 1.3, ease: EASE }}
          className="absolute bottom-6 right-6 max-w-[15rem] bg-ivory/92 p-5 backdrop-blur-md lg:bottom-10 lg:right-10"
        >
          <p className="eyebrow">Sélection du mois</p>
          <p className="mt-2 font-display text-[1.5rem] font-light leading-tight text-forest-deep">
            Goodness Oud Blanc
          </p>
          <p className="mt-1 text-2xs text-muted">
            RiiFFS · Florale Boisée · Extrait de Parfum
          </p>
          <a
            href="/parfum/goodness-oud-roses"
            className="mt-4 inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-gold-dark link-underline"
          >
            Découvrir <IconArrowRight width={13} height={13} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
