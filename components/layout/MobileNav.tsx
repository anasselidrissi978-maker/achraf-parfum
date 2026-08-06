"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getLocaleFromPathname, localePath, stripLocaleFromPath } from "@/lib/locale";
import { CONTACT, primaryNav } from "@/lib/nav";
import { useUI } from "@/lib/store";
import { translateNavLabel, translations } from "@/lib/translation";
import { cx } from "@/lib/utils";
import { IconChevron, IconClose, IconSearch, IconWhatsapp } from "@/components/ui/Icons";

const EASE = [0.16, 1, 0.3, 1] as const;
export function MobileNav() {
  const pathname = usePathname(); const path = stripLocaleFromPath(pathname); const locale = getLocaleFromPathname(pathname);
  const open = useUI((state) => state.menuOpen); const toggleMenu = useUI((state) => state.toggleMenu); const openSearch = useUI((state) => state.openSearch);
  const [brandsOpen, setBrandsOpen] = useState(false); const brands = primaryNav.find((item) => item.label === "Marques");
  useEffect(() => {
    if (!open) return; const scrollY = window.scrollY; const body = document.body; const html = document.documentElement;
    const previous = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow, htmlOverflow: html.style.overflow };
    body.style.position = "fixed"; body.style.top = `-${scrollY}px`; body.style.width = "100%"; body.style.overflow = "hidden"; html.style.overflow = "hidden";
    return () => { body.style.position = previous.position; body.style.top = previous.top; body.style.width = previous.width; body.style.overflow = previous.overflow; html.style.overflow = previous.htmlOverflow; window.scrollTo(0, scrollY); };
  }, [open]);
  useEffect(() => toggleMenu(false), [pathname, toggleMenu]);
  const close = () => toggleMenu(false);
  return <AnimatePresence>{open && <>
    <motion.button type="button" aria-label={translations.header.closeMenu[locale]} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-[190] cursor-default bg-black/55 backdrop-blur-[2px] lg:hidden" />
    <motion.aside role="dialog" aria-modal="true" aria-label="Menu principal" initial={{ x: locale === "ar" ? "100%" : "-100%" }} animate={{ x: 0 }} exit={{ x: locale === "ar" ? "100%" : "-100%" }} transition={{ duration: 0.42, ease: EASE }} className="fixed inset-y-0 start-0 z-[200] flex w-[88vw] max-w-[25rem] flex-col overflow-hidden bg-[#fffdf7] shadow-deep lg:hidden" style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="flex items-center justify-between border-b border-wine/10 px-5 py-4"><div><p className="font-display text-xl font-semibold tracking-[0.08em] text-wine">ACHRAF PARFUM</p><p className="text-[0.62rem] text-gold-dark" dir="rtl">عطرك… تاج أناقتك</p></div><button type="button" onClick={close} className="grid size-11 place-items-center text-wine" aria-label={translations.header.closeMenu[locale]}><IconClose width={25} height={25} /></button></div>
      <button type="button" onClick={() => { close(); window.setTimeout(openSearch, 150); }} className="mx-5 mt-5 flex min-h-14 items-center gap-3 rounded-xl border-2 border-wine/25 bg-white px-4 text-start text-sm font-medium text-wine shadow-sm"><IconSearch width={23} height={23} strokeWidth={1.7} />{locale === "ar" ? "ابحث في المتجر" : "Rechercher dans le catalogue"}</button>
      <nav className="mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 [-webkit-overflow-scrolling:touch]" aria-label="Navigation mobile"><ul className="divide-y divide-wine/10 border-y border-wine/10">{primaryNav.map((item) => {
        const active = path === item.href || (item.href !== "/" && path.startsWith(`${item.href}/`));
        if (item.label === "Marques") return <li key={item.label}><button type="button" onClick={() => setBrandsOpen((value) => !value)} aria-expanded={brandsOpen} className={cx("flex min-h-14 w-full items-center justify-between py-3 text-start text-[0.92rem] font-semibold", active ? "text-wine" : "text-forest-deep")}>{translateNavLabel(item.label, locale)}<IconChevron className={cx("transition-transform", brandsOpen && "rotate-90")} width={18} height={18} /></button><AnimatePresence initial={false}>{brandsOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="mb-4 grid gap-1 border-s-2 border-gold/50 ps-4">{brands?.columns?.[0].links.map((link, index) => <Link key={`${link.label}-${index}`} href={localePath(locale, link.href)} onClick={close} className={cx("flex min-h-11 items-center justify-between px-3 text-sm", index === 0 ? "bg-[#f3e6cf] font-bold text-wine" : "text-forest-deep")}>{link.label}{link.hint && <span className="text-[0.62rem] opacity-55">{link.hint}</span>}</Link>)}</div></motion.div>}</AnimatePresence></li>;
        return <li key={item.label}><Link href={localePath(locale, item.href)} onClick={close} className={cx("flex min-h-14 items-center py-3 text-[0.92rem] font-semibold", active ? "text-wine" : "text-forest-deep")}>{translateNavLabel(item.label, locale)}</Link></li>;
      })}</ul><div className="mt-6 grid grid-cols-2 gap-2"><Link href={localePath("fr", path)} onClick={close} className={cx("grid min-h-11 place-items-center border border-wine/15 text-sm", locale === "fr" && "bg-wine text-white")}>FR</Link><Link href={localePath("ar", path)} onClick={close} className={cx("grid min-h-11 place-items-center border border-wine/15 text-sm", locale === "ar" && "bg-wine text-white")}>العربية</Link></div></nav>
      <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="mx-5 mb-5 flex min-h-14 items-center justify-center gap-3 bg-[#1f9d61] px-5 text-sm font-bold text-white"><IconWhatsapp width={20} height={20} />{translations.header.whatsappCta[locale]}</a>
    </motion.aside>
  </>}</AnimatePresence>;
}
