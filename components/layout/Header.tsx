"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getLocaleFromPathname, localePath, stripLocaleFromPath } from "@/lib/locale";
import { CONTACT, primaryNav } from "@/lib/nav";
import { useCart, useUI } from "@/lib/store";
import { translateNavLabel, translations } from "@/lib/translation";
import { cx } from "@/lib/utils";
import { IconBag, IconMenu, IconSearch, IconTruck, IconWhatsapp } from "@/components/ui/Icons";

export function Header() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const path = stripLocaleFromPath(pathname);
  const openCart = useUI((state) => state.openCart);
  const openSearch = useUI((state) => state.openSearch);
  const toggleMenu = useUI((state) => state.toggleMenu);
  const count = useCart((state) => state.lines.reduce((total, line) => total + line.qty, 0));
  const [mounted, setMounted] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => setBrandsOpen(false), [pathname]);
  const brands = primaryNav.find((item) => item.label === "Marques");

  return <>
    <div className="relative z-50 bg-wine text-cream"><div className="shell-wide flex min-h-9 items-center justify-between gap-3 py-2 text-[0.66rem] uppercase tracking-[0.14em]"><span className="flex items-center gap-2"><IconTruck width={15} height={15} />{translations.topbar.delivery[locale]}</span><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><IconWhatsapp width={15} height={15} /><span className="max-sm:sr-only">WhatsApp</span></a></div></div>
    <header className="sticky top-0 z-[60] border-b border-wine/10 bg-[#fbf7ed]/95 shadow-sm backdrop-blur-xl">
      <div className="shell-wide flex h-[4.75rem] items-center justify-between gap-3 lg:h-[5.25rem]">
        <button type="button" onClick={() => toggleMenu(true)} aria-label={translations.header.openMenu[locale]} className="grid size-12 shrink-0 place-items-center text-wine lg:hidden"><IconMenu width={25} height={25} strokeWidth={1.5} /></button>
        <Link href={localePath(locale, "/")} className="min-w-0 shrink text-center lg:shrink-0" aria-label="Achraf Parfum — accueil"><span className="block whitespace-nowrap font-display text-[1.12rem] font-semibold tracking-[0.07em] text-wine sm:text-[1.8rem] sm:tracking-[0.1em]">ACHRAF PARFUM</span><span className="block text-[0.58rem] tracking-[0.22em] text-gold-dark" dir="rtl">عطرك… تاج أناقتك</span></Link>
        <nav className="mx-auto hidden self-stretch lg:block" aria-label="Navigation principale"><ul className="flex h-full items-center gap-5 xl:gap-7">{primaryNav.map((item) => {
          const href = localePath(locale, item.href); const active = path === item.href || (item.href !== "/" && path.startsWith(`${item.href}/`)); const isBrands = item.label === "Marques";
          return <li key={item.label} className="relative flex h-full items-center" onMouseEnter={() => isBrands && setBrandsOpen(true)} onMouseLeave={() => isBrands && setBrandsOpen(false)}>
            <Link href={href} onFocus={() => isBrands && setBrandsOpen(true)} className={cx("flex h-full items-center border-b-2 border-transparent text-[0.69rem] font-semibold uppercase tracking-[0.1em] text-forest-deep transition-colors hover:border-wine hover:text-wine", active && "border-wine text-wine")}>{translateNavLabel(item.label, locale)}</Link>
            {isBrands && <AnimatePresence>{brandsOpen && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute start-1/2 top-full w-72 -translate-x-1/2 border border-wine/10 bg-[#fffdf7] p-3 shadow-deep">{brands?.columns?.[0].links.map((link, index) => <Link key={`${link.label}-${index}`} href={localePath(locale, link.href)} className={cx("flex items-center justify-between px-4 py-3 text-sm hover:bg-wine hover:text-white", index === 0 && "mb-2 bg-[#f5ead6] font-bold text-wine")}><span>{link.label}</span>{link.hint && <span className="text-[0.62rem] opacity-60">{link.hint}</span>}</Link>)}</motion.div>}</AnimatePresence>}
          </li>;
        })}</ul></nav>
        <div className="flex shrink-0 items-center gap-1"><button type="button" onClick={openSearch} aria-label={translations.header.search[locale]} className="flex h-11 items-center gap-2 rounded-full border border-wine/20 bg-white px-3 text-wine shadow-sm transition-colors hover:bg-wine hover:text-white sm:px-4"><IconSearch width={21} height={21} strokeWidth={1.7} /><span className="hidden text-xs font-semibold sm:inline lg:hidden xl:inline">{translations.header.search[locale]}</span></button><button type="button" onClick={openCart} aria-label={translations.header.cart[locale]} className="relative grid size-11 place-items-center text-wine"><IconBag width={23} height={23} strokeWidth={1.5} />{mounted && count > 0 && <span className="absolute end-0 top-0 grid size-5 place-items-center rounded-full bg-wine text-[0.6rem] text-white">{count}</span>}</button></div>
      </div>
    </header>
  </>;
}
