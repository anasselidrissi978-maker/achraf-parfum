"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { featuredReviews } from "@/lib/data/reviews";
import { cx, formatDate } from "@/lib/utils";
import { IconArrowLeft, IconArrowRight } from "@/components/ui/Icons";
import { Rating } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((d: 1 | -1) => {
    setDir(d);
    setI((v) => (v + d + featuredReviews.length) % featuredReviews.length);
  }, []);

  useEffect(() => {
    const id = setInterval(() => go(1), 7500);
    return () => clearInterval(id);
  }, [go]);

  const r = featuredReviews[i];

  return (
    <section className="section bg-ivory">
      <div className="shell">
        <Reveal className="text-center">
          <p className="eyebrow">Ils nous font confiance</p>
          <h2 className="mt-4 text-d3">
            La parole est <span className="display-italic text-gold-dark">à vous</span>
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-3xl">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 font-display text-[9rem] leading-none text-gold/18"
          >
            &ldquo;
          </span>

          <div className="relative min-h-[19rem] sm:min-h-[16rem]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.blockquote
                key={r.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 26 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -26 }}
                transition={{ duration: 0.65, ease: EASE }}
                className="relative text-center"
              >
                <Rating value={r.rating} size={17} className="justify-center" />
                <p className="mt-6 font-display text-[1.6rem] font-light leading-snug text-forest-deep sm:text-[2rem]">
                  {r.title}
                </p>
                <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
                  {r.body}
                </p>
                <footer className="mt-7 text-2xs uppercase tracking-[0.18em] text-faint">
                  {r.author} · {r.city}
                  {r.verified && (
                    <span className="ml-2 text-success normal-case tracking-normal">
                      ✓ achat vérifié
                    </span>
                  )}
                  <span className="ml-2 normal-case tracking-normal">
                    — {formatDate(r.date)}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              onClick={() => go(-1)}
              aria-label="Avis précédent"
              className="grid size-10 place-items-center border border-forest/15 text-forest-deep transition-all duration-400 hover:border-forest hover:bg-forest hover:text-cream"
            >
              <IconArrowLeft width={16} height={16} />
            </button>

            <ol className="flex gap-2" role="tablist" aria-label="Avis clients">
              {featuredReviews.map((rev, idx) => (
                <li key={rev.id}>
                  <button
                    role="tab"
                    aria-selected={idx === i}
                    aria-label={`Avis ${idx + 1}`}
                    onClick={() => {
                      setDir(idx > i ? 1 : -1);
                      setI(idx);
                    }}
                    className={cx(
                      "h-px transition-all duration-500 ease-[var(--ease-expo)]",
                      idx === i ? "w-10 bg-gold" : "w-5 bg-forest/20 hover:bg-forest/40",
                    )}
                  />
                </li>
              ))}
            </ol>

            <button
              onClick={() => go(1)}
              aria-label="Avis suivant"
              className="grid size-10 place-items-center border border-forest/15 text-forest-deep transition-all duration-400 hover:border-forest hover:bg-forest hover:text-cream"
            >
              <IconArrowRight width={16} height={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
