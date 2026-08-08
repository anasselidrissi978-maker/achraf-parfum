"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/lib/types";
import { cx } from "@/lib/utils";
import { IconClose, IconEye } from "@/components/ui/Icons";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Gallery({ product: p }: { product: Product }) {
  /*
   * On utilise en priorité la galerie Supabase.
   * Fallback sur les anciennes images pour éviter une fiche cassée
   * si un ancien produit n'a pas encore de galerie.
   */
  const sources =
    p.gallery && p.gallery.length > 0
      ? p.gallery
      : [p.images.hero, p.images.card, p.images.compare].filter(Boolean);

  const uniqueSources = Array.from(new Set(sources));

  const shots = uniqueSources.map((src, index) => ({
    src,
    alt: `${p.name} — photo ${index + 1}`,
  }));

  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [lightbox, setLightbox] = useState(false);

  const frame = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent) => {
    const rect = frame.current?.getBoundingClientRect();

    if (!rect) return;

    setOrigin(
      `${((e.clientX - rect.left) / rect.width) * 100}% ${
        ((e.clientY - rect.top) / rect.height) * 100
      }%`,
    );
  };

  const previous = () => {
    setI((current) => (current === 0 ? shots.length - 1 : current - 1));
  };

  const next = () => {
    setI((current) => (current === shots.length - 1 ? 0 : current + 1));
  };

  if (shots.length === 0) {
    return (
      <div className="flex min-h-[420px] items-center justify-center bg-cream text-sm text-forest-deep/40">
        Aucun visuel disponible
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[5rem_minmax(0,1fr)] lg:items-start">
        {/* =========================
            MINIATURES
        ========================== */}
        <ul className="order-2 flex justify-center gap-3 overflow-x-auto pb-1 lg:order-1 lg:sticky lg:top-32 lg:flex-col lg:justify-start">
          {shots.map((shot, index) => (
            <li key={`${shot.src}-${index}`} className="shrink-0">
              <button
                type="button"
                onClick={() => setI(index)}
                aria-label={`Afficher la photo ${index + 1}`}
                aria-current={i === index}
                className={cx(
                  "flex h-20 w-16 items-center justify-center overflow-hidden border bg-cream p-1 transition-all duration-300 lg:h-24 lg:w-20",
                  i === index
                    ? "border-gold"
                    : "border-transparent hover:border-forest/25",
                )}
              >
                <Image
                  src={shot.src}
                  alt=""
                  width={160}
                  height={200}
                  quality={95}
                  sizes="80px"
                  className="h-full w-full object-contain"
                />
              </button>
            </li>
          ))}
        </ul>

        {/* =========================
            IMAGE PRINCIPALE
        ========================== */}
        <div
          ref={frame}
          onMouseEnter={() => setZoom(true)}
          onMouseLeave={() => setZoom(false)}
          onMouseMove={move}
          onClick={() => setLightbox(true)}
          className="group relative order-1 flex min-h-[420px] cursor-zoom-in items-center justify-center overflow-hidden bg-cream px-5 py-8 sm:min-h-[520px] lg:order-2 lg:min-h-[620px] lg:px-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={shots[i].src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex w-full items-center justify-center"
            >
              <Image
                src={shots[i].src}
                alt={shots[i].alt}
                width={1200}
                height={1500}
                priority={i === 0}
                quality={95}
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 80vw, 42vw"
                style={{ transformOrigin: origin }}
                className={cx(
                  "max-h-[430px] w-auto max-w-full object-contain transition-transform duration-700 ease-[var(--ease-expo)] sm:max-h-[520px] lg:max-h-[600px]",
                  zoom ? "lg:scale-[1.18]" : "scale-100",
                )}
              />
            </motion.div>
          </AnimatePresence>

          {/* Bouton agrandir */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(true);
            }}
            aria-label="Agrandir l'image"
            className="absolute bottom-4 right-4 grid size-11 place-items-center bg-paper/90 text-forest-deep backdrop-blur-sm transition-all duration-300 hover:bg-paper lg:opacity-0 lg:group-hover:opacity-100"
          >
            <IconEye width={17} height={17} />
          </button>

          <p className="pointer-events-none absolute bottom-5 left-5 hidden text-2xs uppercase tracking-[0.16em] text-forest-deep/45 lg:block lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover:opacity-100">
            Cliquez pour agrandir
          </p>
        </div>
      </div>

      {/* =========================
          LIGHTBOX
      ========================== */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-forest-deep/95 p-4 sm:p-6"
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${p.name} — galerie`}
          >
            {/* Fermer */}
            <button
              type="button"
              onClick={() => setLightbox(false)}
              aria-label="Fermer"
              className="absolute right-4 top-4 z-20 grid size-12 place-items-center text-cream/75 transition-colors hover:text-cream sm:right-6 sm:top-6"
            >
              <IconClose width={25} height={25} />
            </button>

            {/* Précédent */}
            {shots.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  previous();
                }}
                aria-label="Photo précédente"
                className="absolute left-2 top-1/2 z-20 flex size-12 -translate-y-1/2 items-center justify-center bg-paper/10 text-4xl text-cream backdrop-blur-sm transition-colors hover:bg-paper/20 sm:left-6"
              >
                ‹
              </button>
            )}

            {/* Image */}
            <motion.div
              key={shots[i].src}
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="relative flex max-h-[90dvh] w-full max-w-5xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={shots[i].src}
                alt={shots[i].alt}
                width={1800}
                height={2200}
                quality={100}
                sizes="95vw"
                className="max-h-[86dvh] w-auto max-w-full object-contain"
              />
            </motion.div>

            {/* Suivant */}
            {shots.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Photo suivante"
                className="absolute right-2 top-1/2 z-20 flex size-12 -translate-y-1/2 items-center justify-center bg-paper/10 text-4xl text-cream backdrop-blur-sm transition-colors hover:bg-paper/20 sm:right-6"
              >
                ›
              </button>
            )}

            {/* Compteur */}
            {shots.length > 1 && (
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/20 px-4 py-2 text-xs tracking-widest text-cream/80 backdrop-blur-sm">
                {i + 1} / {shots.length}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}