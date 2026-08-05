"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getProducts } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { useCompare } from "@/lib/store";
import { IconClose, IconScale } from "@/components/ui/Icons";

const EASE = [0.16, 1, 0.3, 1] as const;

export function CompareBar() {
  const locale = getLocaleFromPathname(usePathname());
  const slugs = useCompare((s) => s.slugs);
  const remove = useCompare((s) => s.remove);
  const clear = useCompare((s) => s.clear);
  const items = getProducts(slugs);

  return (
    <AnimatePresence>
      {items.length > 0 && (
        <motion.div
          initial={{ y: "120%" }}
          animate={{ y: 0 }}
          exit={{ y: "120%" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-70 border-t border-forest/12 bg-ivory/95 backdrop-blur-xl"
        >
          <div className="shell flex items-center gap-4 py-3.5">
            <IconScale className="hidden shrink-0 text-gold-dark sm:block" />
            <p className="hidden shrink-0 text-2xs uppercase tracking-[0.16em] text-muted lg:block">
              Comparateur
            </p>

            <ul className="flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto no-scrollbar">
              {items.map((p) => (
                <li key={p.slug} className="relative shrink-0">
                  <Image
                    src={p.images.card}
                    alt={p.name}
                    width={100}
                    height={125}
                    className="h-14 w-11 object-cover"
                  />
                  <button
                    onClick={() => remove(p.slug)}
                    aria-label={`Retirer ${p.name} du comparateur`}
                    className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-pill bg-forest text-cream"
                  >
                    <IconClose width={11} height={11} />
                  </button>
                </li>
              ))}
              {Array.from({ length: 3 - items.length }).map((_, i) => (
                <li
                  key={`slot-${i}`}
                  className="grid h-14 w-11 shrink-0 place-items-center border border-dashed border-forest/20 text-[0.6rem] text-faint"
                >
                  +
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 items-center gap-3">
              <button
                onClick={clear}
                className="text-2xs uppercase tracking-[0.14em] text-muted link-underline max-sm:hidden"
              >
                Vider
              </button>
              <Link
                href={localePath(locale, "/comparateur")}
                className="inline-flex h-10 items-center bg-forest px-5 text-2xs font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-deep"
              >
                Comparer <span className="tnum ml-1.5">({items.length})</span>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
