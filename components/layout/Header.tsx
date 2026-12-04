"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getLocaleFromPathname, localePath, stripLocaleFromPath } from "@/lib/locale";
import { useCart, useUI } from "@/lib/store";
import { translations } from "@/lib/translation";
import { IconBag, IconMenu, IconSearch } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";

const MENU_EASE = [0.19, 1, 0.22, 1] as const;
const desktopLinks = [
  { href: "/", fr: "Accueil", ar: "الرئيسية" },
  { href: "/maisons", fr: "Marques", ar: "العلامات" },
  { href: "/collections/homme", fr: "Homme", ar: "رجالي" },
  { href: "/collections/femme", fr: "Femme", ar: "نسائي" },
  { href: "/collections/unisexe", fr: "Mixte", ar: "للجميع" },
  { href: "/boutique", fr: "Boutique", ar: "المتجر" },
] as const;

export function Header() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const currentPath = stripLocaleFromPath(pathname);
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

  return (
    <header className="sticky top-0 z-[60] border-b border-gold/25 bg-[#031b12] text-cream shadow-[0_4px_20px_rgba(2,15,10,.15)]">
      <div dir="ltr" className="shell-wide flex h-[4.25rem] items-center justify-between gap-3 sm:h-[4.75rem] xl:h-[5.5rem]">
        <div className="flex min-w-0 shrink-0 items-center gap-1 sm:gap-2">
          <motion.button
            type="button"
            onClick={launchMenu}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.2, ease: MENU_EASE }}
            aria-label={translations.header.openMenu[locale]}
            className="grid size-10 shrink-0 place-items-center text-gold-light transition-colors hover:text-gold-pale sm:size-11"
          >
            <IconMenu width={26} height={26} strokeWidth={1.3} />
          </motion.button>
          <Logo href={localePath(locale, "/")} className="h-[3.5rem] w-auto sm:h-[4.1rem] xl:h-[4.8rem]" />
        </div>

        <nav dir={locale === "ar" ? "rtl" : "ltr"} aria-label={locale === "ar" ? "التنقل الرئيسي" : "Navigation principale"} className="hidden min-w-0 items-center justify-center gap-4 xl:flex 2xl:gap-7">
          {desktopLinks.map((link) => {
            const active = currentPath === link.href;
            return (
              <Link
                key={link.href}
                href={localePath(locale, link.href)}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap py-3 text-sm font-medium transition-colors hover:text-gold-light 2xl:text-[0.95rem] ${active ? "text-gold-light after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-gold-light" : "text-cream/90"}`}
              >
                {link[locale]}
                {link.href === "/maisons" && <span aria-hidden className="ms-1 text-gold-light">⌄</span>}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button type="button" onClick={openSearch} aria-label={translations.header.search[locale]} className="grid size-10 place-items-center text-gold-light transition-colors hover:text-gold-pale xl:hidden">
            <IconSearch width={23} height={23} strokeWidth={1.5} />
          </button>
          <button type="button" onClick={openSearch} aria-label={translations.header.search[locale]} className="hidden min-h-11 w-[13rem] items-center gap-3 rounded-full border border-gold-light/80 px-4 text-start text-[0.74rem] text-cream/85 transition-colors hover:border-gold-pale hover:text-cream xl:flex 2xl:w-[18rem]">
            <IconSearch width={21} height={21} strokeWidth={1.5} className="shrink-0 text-gold-light" />
            <span dir={locale === "ar" ? "rtl" : "ltr"} className="truncate">{locale === "ar" ? "ابحث عن عطر..." : "Rechercher un parfum..."}</span>
          </button>
          <button type="button" onClick={openCart} aria-label={translations.header.cart[locale]} className="relative grid size-10 place-items-center text-gold-light transition-colors hover:text-gold-pale sm:size-11">
            <IconBag width={25} height={25} strokeWidth={1.4} />
            {mounted && count > 0 && <span className="absolute -end-1 -top-0.5 grid size-5 place-items-center rounded-full bg-gold-light text-[0.6rem] font-semibold text-forest-deep">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
