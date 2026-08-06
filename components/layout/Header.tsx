"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { useCart, useUI } from "@/lib/store";
import { translations } from "@/lib/translation";
import { IconBag, IconMenu, IconSearch } from "@/components/ui/Icons";

const MENU_EASE = [0.19, 1, 0.22, 1] as const;

export function Header() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const openCart = useUI((state) => state.openCart);
  const openSearch = useUI((state) => state.openSearch);
  const toggleMenu = useUI((state) => state.toggleMenu);
  const count = useCart((state) => state.lines.reduce((total, line) => total + line.qty, 0));
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-[60] border-b border-gold/20 bg-forest-deep text-cream shadow-[0_4px_20px_rgba(7,31,24,.12)]">
      <div className="shell-wide grid h-[4.5rem] grid-cols-[4.5rem_minmax(0,1fr)_4.5rem] items-center sm:h-[5.25rem] sm:grid-cols-[6rem_minmax(0,1fr)_6rem]">
        <motion.button
          type="button"
          onClick={() => toggleMenu(true)}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.2, ease: MENU_EASE }}
          aria-label={translations.header.openMenu[locale]}
          className="grid size-12 place-items-center justify-self-start text-gold-pale transition-colors hover:text-gold"
        >
          <IconMenu width={27} height={27} strokeWidth={1.35} />
        </motion.button>

        <Link href={localePath(locale, "/")} className="min-w-0 text-center" aria-label="Achraf Parfum — accueil">
          <span className="block truncate font-display text-[1.22rem] font-medium leading-none tracking-[0.09em] text-gold-light sm:text-[1.75rem]">ACHRAF PARFUM</span>
          <span className="mt-1.5 block text-[0.48rem] font-medium uppercase tracking-[0.29em] text-cream/65 sm:text-[0.56rem]">Maison de parfum</span>
        </Link>

        <div className="flex items-center justify-self-end">
          <button type="button" onClick={openSearch} aria-label={translations.header.search[locale]} className="grid size-10 place-items-center text-gold-pale transition-colors hover:text-gold sm:size-11">
            <IconSearch width={23} height={23} strokeWidth={1.4} />
          </button>
          <button type="button" onClick={openCart} aria-label={translations.header.cart[locale]} className="relative grid size-10 place-items-center text-gold-pale transition-colors hover:text-gold sm:size-11">
            <IconBag width={24} height={24} strokeWidth={1.35} />
            {mounted && count > 0 && <span className="absolute end-[-2px] top-0 grid size-5 place-items-center rounded-full bg-gold text-[0.6rem] font-semibold text-forest-deep">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
