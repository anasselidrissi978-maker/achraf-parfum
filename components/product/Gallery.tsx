"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/lib/types";
import { cx } from "@/lib/utils";
import { IconClose, IconEye } from "@/components/ui/Icons";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Gallery({ product: p }: { product: Product }) {
  const shots = [
    { src: p.images.hero, alt: `${p.name} — flacon et coffret` },
    { src: p.images.card, alt: `${p.name} — détail du flacon` },
    ...(p.inspiredBy
      ? [{ src: p.images.compare, alt: `${p.name} face à ${p.inspiredBy}` }]
      : []),
  ];

  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [lightbox, setLightbox] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return;
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[5rem_1fr] lg:items-start">
        {/* Vignettes */}
        <ul className="order-2 flex gap-3 lg:order-1 lg:sticky lg:top-32 lg:flex-col">
          {shots.map((s, idx) => (
            <li key={s.src}>
              <button
                onClick={() => setI(idx)}
                aria-label={`Visuel ${idx + 1}`}
                aria-current={i === idx}
                className={cx(
                  "block w-16 overflow-hidden border transition-colors duration-400 lg:w-20",
                  i === idx ? "border-gold" : "border-transparent hover:border-forest/25",
                )}
              >
                <Image
                  src={s.src}
                  alt=""
                  width={160}
                  height={200}
                  className="ratio-bottle w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>

        {/* Visuel principal */}
        <div
          ref={frame}
          onMouseEnter={() => setZoom(true)}
          onMouseLeave={() => setZoom(false)}
          onMouseMove={move}
          className="group relative order-1 overflow-hidden bg-cream lg:order-2"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={shots[i].src}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <Image
                src={shots[i].src}
                alt={shots[i].alt}
                width={1200}
                height={1500}
                priority={i === 0}
                sizes="(max-width: 1024px) 100vw, 46vw"
                style={{ transformOrigin: origin }}
                className={cx(
                  "ratio-bottle w-full object-cover transition-transform duration-700 ease-[var(--ease-expo)]",
                  zoom ? "scale-[1.75]" : "scale-100",
                )}
              />
            </motion.div>
          </AnimatePresence>

          <button
            onClick={() => setLightbox(true)}
            aria-label="Agrandir l'image"
            className="absolute bottom-4 right-4 grid size-11 place-items-center bg-paper/90 text-forest-deep opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100 max-lg:opacity-100"
          >
            <IconEye width={17} height={17} />
          </button>

          <p className="pointer-events-none absolute bottom-5 left-5 text-2xs uppercase tracking-[0.16em] text-forest-deep/45 opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-lg:hidden">
            Survolez pour zoomer
          </p>
        </div>
      </div>

      {/* Visionneuse */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-110 flex items-center justify-center bg-forest-deep/94 p-6"
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${p.name} — visuel agrandi`}
          >
            <button
              onClick={() => setLightbox(false)}
              aria-label="Fermer"
              className="absolute right-6 top-6 grid size-11 place-items-center text-cream/70 transition-colors hover:text-cream"
            >
              <IconClose width={24} height={24} />
            </button>
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="relative max-h-full w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={shots[i].src}
                alt={shots[i].alt}
                width={1600}
                height={2000}
                className="max-h-[86dvh] w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
