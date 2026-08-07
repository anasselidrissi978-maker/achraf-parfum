"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { IconClose } from "@/components/ui/Icons";
import { designers, products } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";

const EASE = [0.19, 1, 0.22, 1] as const;

const availableBrands = designers
  .map((brand) => ({
    ...brand,
    count: products.filter((product) => product.inspiredSlug === brand.slug).length,
  }))
  .filter((brand) => brand.count > 0)
  .sort((a, b) => a.name.localeCompare(b.name, "fr"));

export function BrandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const html = document.documentElement;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
      htmlOverflow: html.style.overflow,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 420);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.width = previous.width;
      body.style.overflow = previous.overflow;
      html.style.overflow = previous.htmlOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [open, onClose]);

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label={locale === "ar" ? "إغلاق قائمة العلامات" : "Fermer le menu des marques"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: EASE }}
            onClick={onClose}
            className="fixed inset-0 z-[400] cursor-default bg-black/70"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={locale === "ar" ? "العلامات التجارية" : "Marques"}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-y-0 right-0 z-[500] flex w-[min(23rem,calc(100vw-3rem))] flex-col overflow-hidden bg-ivory shadow-deep sm:w-[min(28rem,calc(100vw-4rem))]"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
          >
            <div className="flex min-h-[5rem] shrink-0 items-center justify-between gap-5 border-b border-forest/10 bg-white px-5 sm:px-7">
              <div>
                <p className="text-[0.58rem] font-medium uppercase tracking-[0.2em] text-gold-dark">
                  {locale === "ar" ? "اختر علامتك" : "Choisir une marque"}
                </p>
                <h2 className="mt-1 font-display text-[1.65rem] font-light leading-none text-forest-deep">
                  {locale === "ar" ? "العلامات التجارية" : "Marques"}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={locale === "ar" ? "إغلاق" : "Fermer"}
                className="grid size-11 shrink-0 place-items-center border border-forest/10 text-forest transition-colors duration-300 hover:bg-forest-tint"
              >
                <IconClose width={21} height={21} />
              </button>
            </div>

            <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 [-webkit-overflow-scrolling:touch]" aria-label={locale === "ar" ? "قائمة العلامات" : "Liste des marques"}>
              <ul className="divide-y divide-forest/10 border-y border-forest/10">
                {availableBrands.map((brand) => (
                  <li key={brand.slug}>
                    <Link
                      href={localePath(locale, `/boutique?createur=${encodeURIComponent(brand.slug)}`)}
                      onClick={onClose}
                      className="group flex min-h-[3.6rem] items-center justify-between gap-4 py-3 text-forest-deep transition-colors duration-300 hover:text-gold-dark"
                    >
                      <span className="font-display text-[1.18rem] leading-tight sm:text-[1.3rem]">{brand.name}</span>
                      <span className="flex shrink-0 items-center gap-3">
                        <span className="text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                          {brand.count} {locale === "ar" ? "عطر" : brand.count > 1 ? "parfums" : "parfum"}
                        </span>
                        <span aria-hidden className="text-gold-dark transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">→</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
