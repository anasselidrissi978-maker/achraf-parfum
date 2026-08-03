"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { House } from "@/lib/types";
import { Breadcrumbs, ScrollCue } from "@/components/ui/misc";
import { TextReveal } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

export function HouseHero({
  house,
  cover,
  count,
}: {
  house: House;
  cover: string;
  count: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const a = house.ambience;

  return (
    <section
      ref={ref}
      className="ambience relative flex min-h-[86dvh] flex-col justify-end overflow-hidden"
      style={
        {
          "--amb-bg": a.bg,
          "--amb-surface": a.surface,
          "--amb-fg": a.fg,
          "--amb-accent": a.accent,
          "--amb-accent-soft": a.accentSoft,
        } as React.CSSProperties
      }
    >
      {/* Toile de fond */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src={cover}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ opacity: a.dark ? 0.55 : 0.42 }}
        />
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background: a.dark
            ? `linear-gradient(to top, ${a.bg} 6%, ${a.bg}dd 34%, ${a.bg}55 70%, ${a.bg}22)`
            : `linear-gradient(to top, ${a.bg} 6%, ${a.bg}e6 32%, ${a.bg}88 68%, ${a.bg}44)`,
        }}
      />

      <div className="shell relative pb-20 pt-32 lg:pb-28">
        <motion.div style={{ opacity: fade }}>
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Maisons", href: "/maisons" },
              { label: house.name },
            ]}
            className="[&_*]:!text-[color:var(--amb-muted)]"
          />

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-2xs uppercase tracking-[0.22em]"
               style={{ color: a.accent }}>
            <span>{house.origin}</span>
            <span className="size-1 rotate-45" style={{ background: a.accent }} />
            <span>Depuis {house.founded}</span>
            <span className="size-1 rotate-45" style={{ background: a.accent }} />
            <span>{count} parfums</span>
          </div>

          <h1
            className="mt-6 text-d1 leading-[0.92]"
            style={{ color: "var(--amb-fg)" }}
          >
            <TextReveal delay={0.2} lines={[house.name]} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: EASE }}
            className="mt-7 max-w-2xl font-display text-[1.6rem] font-light italic leading-snug lg:text-[2rem]"
            style={{ color: a.accentSoft }}
          >
            « {house.tagline} »
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.95 }}
            className="mt-6 max-w-xl text-base leading-relaxed"
            style={{ color: "var(--amb-muted)" }}
          >
            {house.short}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-14 hidden lg:block"
            style={{ color: "var(--amb-muted)" }}
          >
            <ScrollCue label="La collection" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
