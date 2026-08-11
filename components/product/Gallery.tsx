"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/lib/types";
import { IconClose } from "@/components/ui/Icons";

export function Gallery({ product }: { product: Product }) {
  const sources =
    product.gallery?.length > 0
      ? product.gallery
      : [
          product.images?.hero,
          product.images?.card,
          product.images?.compare,
        ].filter(Boolean);

  const images = Array.from(new Set(sources)) as string[];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentImage =
    images[activeIndex] || "/img/product-placeholder.svg";

  const previous = useCallback(() => {
    setActiveIndex((index) =>
      index === 0 ? images.length - 1 : index - 1,
    );
  }, [images.length]);

  const next = useCallback(() => {
    setActiveIndex((index) =>
      index === images.length - 1 ? 0 : index + 1,
    );
  }, [images.length]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, previous, next]);

  return (
    <>
      <div className="w-full">
        {/* IMAGE PRINCIPALE */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="group relative flex max-h-[70vh] w-full items-center justify-center overflow-hidden bg-transparent"
          aria-label={`Agrandir ${product.name}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-center"
            >
              {/* Pas de ratio ni de hauteur fixes : l'image garde ses
                  proportions réelles (carrée, portrait ou paysage), bornée
                  uniquement en hauteur pour ne pas déborder de l'écran. */}
              <Image
                src={currentImage}
                alt={`${product.name} — photo ${activeIndex + 1}`}
                width={1400}
                height={1600}
                priority={activeIndex === 0}
                quality={100}
                sizes="(max-width:1024px)100vw,45vw"
                className="h-auto max-h-[70vh] w-auto max-w-full object-contain drop-shadow-2xl"
              />
            </motion.div>
          </AnimatePresence>

          <span className="absolute bottom-5 right-5 text-[10px] uppercase tracking-[0.16em] text-forest-deep/45 opacity-0 transition-opacity group-hover:opacity-100">
            Cliquer pour agrandir
          </span>
        </button>

        {/* MINIATURES */}
        {images.length > 1 && (
          <div className="mt-8 flex justify-center gap-5">
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Afficher la photo ${index + 1}`}
                className={`flex h-[90px] w-[90px] items-center justify-center overflow-hidden rounded-lg border p-1 transition-all duration-300 ${
                  activeIndex === index
                    ? "border-gold scale-105"
                    : "border-neutral-200 hover:border-gold"
                }`}
              >
                {/* Hauteur fixe pour l'alignement de la rangée, largeur
                    libre : chaque miniature garde son ratio réel. */}
                <Image
                  src={image}
                  alt=""
                  width={90}
                  height={90}
                  sizes="90px"
                  className="h-full max-h-full w-auto max-w-full object-contain"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-5 top-5 z-30 grid size-12 place-items-center text-white"
            >
              <IconClose width={28} height={28} />
            </button>

            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  previous();
                }}
                className="absolute left-6 top-1/2 z-30 -translate-y-1/2 text-5xl text-white"
              >
                ‹
              </button>
            )}

            <div
              className="flex max-h-[90vh] max-w-6xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={currentImage}
                alt={`${product.name} — photo ${activeIndex + 1}`}
                width={1800}
                height={2200}
                quality={100}
                className="max-h-[88vh] w-auto object-contain"
              />
            </div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-6 top-1/2 z-30 -translate-y-1/2 text-5xl text-white"
              >
                ›
              </button>
            )}

            {images.length > 1 && (
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-white/70">
                {activeIndex + 1} / {images.length}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}