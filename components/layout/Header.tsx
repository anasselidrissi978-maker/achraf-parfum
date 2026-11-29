"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { useCart, useUI } from "@/lib/store";
import { translations } from "@/lib/translation";
import { IconBag, IconMenu, IconSearch } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";

const MENU_EASE = [0.19, 1, 0.22, 1] as const;

export function Header() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const openCart = useUI((state) => state.openCart);
  const closeCart = useUI((state) => state.closeCart);
  const openSearch = useUI((state) => state.openSearch);
  const closeSearch = useUI((state) => state.closeSearch);
  const toggleMenu = useUI((state) => state.toggleMenu);
  const count = useCart((state) => state.lines.reduce((total, line) => total + line.qty, 0));
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const launchMenu = () => {
    closeSearch();
    closeCart();
    toggleMenu(true);
  };
  const launchSearch = () => {
    openSearch();
  };
  const launchCart = () => {
    openCart();
  };

  return (
    <>
      <header className="sticky top-0 z-[60] border-b border-gold/20 bg-forest-deep text-cream shadow-[0_4px_20px_rgba(7,31,24,.12)]">
      <div className="shell-wide grid h-[4.5rem] grid-cols-[3rem_minmax(0,1fr)_auto] items-center sm:h-[5.25rem] sm:grid-cols-[5rem_minmax(0,1fr)_auto]">
        <motion.button
          type="button"
          onClick={launchMenu}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.2, ease: MENU_EASE }}
          aria-label={translations.header.openMenu[locale]}
          className="grid size-12 place-items-center justify-self-start text-gold-pale transition-colors hover:text-gold"
        >
          <IconMenu width={27} height={27} strokeWidth={1.35} />
        </motion.button>

        <div className="min-w-0 justify-self-center">
          <Logo href={localePath(locale, "/")} className="h-[3.65rem] w-auto sm:h-[4.45rem]" />
        </div>

        <div className="flex items-center justify-self-end">
          <Link href={localePath(locale, "/maisons")} className="grid min-h-10 place-items-center px-1.5 text-[0.52rem] font-semibold uppercase tracking-[0.09em] text-gold-pale transition-colors hover:text-gold min-[430px]:px-2 min-[430px]:text-[0.58rem] sm:px-3 sm:text-[0.64rem] sm:tracking-[0.13em]">
            {locale === "ar" ? "ماركات" : "Marques"}
          </Link>
          <button type="button" onClick={launchSearch} aria-label={translations.header.search[locale]} className="grid size-9 place-items-center text-gold-pale transition-colors hover:text-gold sm:size-11">
            <IconSearch width={23} height={23} strokeWidth={1.4} />
          </button>
          <button type="button" onClick={launchCart} aria-label={translations.header.cart[locale]} className="relative grid size-9 place-items-center text-gold-pale transition-colors hover:text-gold sm:size-11">
            <IconBag width={24} height={24} strokeWidth={1.35} />
            {mounted && count > 0 && <span className="absolute end-[-2px] top-0 grid size-5 place-items-center rounded-full bg-gold text-[0.6rem] font-semibold text-forest-deep">{count}</span>}
          </button>
        </div>
      </div>
      </header>
    </>
  );
}
