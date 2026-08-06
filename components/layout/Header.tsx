"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getLocaleFromPathname, localePath, stripLocaleFromPath } from "@/lib/locale";
import { CONTACT, primaryNav } from "@/lib/nav";
import { useCart, useUI } from "@/lib/store";
import { translateNavLabel, translations } from "@/lib/translation";
import { cx } from "@/lib/utils";
import { IconBag, IconMenu, IconSearch, IconTruck, IconWhatsapp } from "@/components/ui/Icons";

const MENU_EASE = [0.19, 1, 0.22, 1] as const;

export function Header() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const path = stripLocaleFromPath(pathname);
  const openCart = useUI((state) => state.openCart);
  const openSearch = useUI((state) => state.openSearch);
  const toggleMenu = useUI((state) => state.toggleMenu);
  const count = useCart((state) => state.lines.reduce((total, line) => total + line.qty, 0));
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return <>
    <div className="relative z-50 bg-forest-deep text-cream"><div className="shell-wide flex min-h-9 items-center justify-between gap-3 py-2 text-[0.64rem] uppercase tracking-[0.18em]"><span className="flex items-center gap-2"><IconTruck width={15} height={15} className="text-gold" />{translations.topbar.delivery[locale]}</span><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-6 items-center gap-2 text-gold-light transition-colors duration-300 hover:text-white"><IconWhatsapp width={15} height={15} /><span className="max-sm:sr-only">WhatsApp</span></a></div></div>
    <header className="sticky top-0 z-[60] border-b border-forest/10 bg-cream/95 backdrop-blur-xl">
      <div className="shell-wide grid h-[4.375rem] grid-cols-[3rem_minmax(0,1fr)_6rem] items-center gap-2 xl:flex xl:h-[4.75rem] xl:gap-5">
        <motion.button
          type="button"
          onClick={() => toggleMenu(true)}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.2, ease: MENU_EASE }}
          aria-label={translations.header.openMenu[locale]}
          className="grid size-12 shrink-0 place-items-center text-forest xl:hidden"
        >
          <IconMenu width={22} height={22} strokeWidth={1.45} />
        </motion.button>
        <Link href={localePath(locale, "/")} className="min-w-0 text-center xl:shrink-0 xl:text-start" aria-label="Achraf Parfum — accueil"><span className="block whitespace-nowrap font-display text-[1.2rem] font-medium tracking-[0.08em] text-forest-deep sm:text-[1.55rem] xl:text-[1.72rem]">ACHRAF PARFUM</span><span className="block text-[0.54rem] tracking-[0.2em] text-gold-dark" dir="rtl">عطرك… تاج أناقتك</span></Link>
        <nav className="mx-auto hidden h-full min-w-0 flex-1 xl:block" aria-label="Navigation principale"><ul className="flex h-full items-center justify-center gap-4 2xl:gap-6">{primaryNav.map((item) => {
          const href = localePath(locale, item.href); const active = path === item.href || (item.href !== "/" && path.startsWith(`${item.href}/`));
          return <li key={item.label} className="relative flex h-full items-center">
            <Link href={href} className={cx("relative flex h-full items-center whitespace-nowrap text-[0.65rem] font-medium uppercase tracking-[0.08em] text-ink transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-[var(--ease-expo)] hover:text-forest hover:after:scale-x-100", active && "text-forest after:scale-x-100")}>{translateNavLabel(item.label, locale)}</Link>
          </li>;
        })}</ul></nav>
        <div className="flex shrink-0 items-center justify-end gap-1 xl:gap-2"><button type="button" onClick={openSearch} aria-label={translations.header.search[locale]} className="grid size-11 place-items-center text-forest transition-colors duration-300 hover:text-gold-dark xl:flex xl:h-[2.9rem] xl:w-[clamp(15rem,22vw,22rem)] xl:justify-between xl:border xl:border-forest/15 xl:bg-white/75 xl:px-4 xl:text-muted xl:hover:border-forest/35 xl:hover:bg-white xl:hover:text-forest"><span className="hidden text-[0.76rem] font-light xl:inline">{locale === "ar" ? "ابحث في المتجر" : "Rechercher dans le catalogue"}</span><IconSearch width={21} height={21} strokeWidth={1.55} /></button><button type="button" onClick={openCart} aria-label={translations.header.cart[locale]} className="relative grid size-11 place-items-center text-forest transition-colors duration-300 hover:text-gold-dark"><IconBag width={23} height={23} strokeWidth={1.45} />{mounted && count > 0 && <span className="absolute end-0 top-0 grid size-5 place-items-center rounded-full bg-forest text-[0.6rem] text-white">{count}</span>}</button></div>
      </div>
    </header>
  </>;
}
