"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IconChevron, IconClose, IconSearch, IconWhatsapp } from "@/components/ui/Icons";
import { getLocaleFromPathname, localePath, stripLocaleFromPath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { useUI } from "@/lib/store";
import { translations } from "@/lib/translation";
import { cx } from "@/lib/utils";

const EASE = [0.19, 1, 0.22, 1] as const;

const shopLinks = [
  { href: "/collections/homme", fr: "Parfums Homme", ar: "عطور رجالية" },
  { href: "/collections/femme", fr: "Parfums Femme", ar: "عطور نسائية" },
  { href: "/boutique?inspiration=1", fr: "Parfums Designer", ar: "عطور المصممين" },
  { href: "/collections/niche", fr: "Parfums de Niche", ar: "عطور النيش" },
  { href: "/collections/orientale", fr: "Dupes Original", ar: "بدائل أصلية" },
  { href: "/coffrets", fr: "Coffrets", ar: "صناديق الهدايا" },
  { href: "/ibraq", fr: "IBRAQ", ar: "إبراق" },
] as const;

const houseLinks = [
  { href: "/boutique?q=Gissah", fr: "Gissah", ar: "جيساه" },
  { href: "/boutique?maison=asrar", fr: "Maison Asrar", ar: "دار أسرار" },
  { href: "/boutique?maison=riiffs", fr: "Riff", ar: "ريف" },
] as const;

export function MobileNav() {
  const pathname = usePathname();
  const path = stripLocaleFromPath(pathname);
  const locale = getLocaleFromPathname(pathname);
  const open = useUI((state) => state.menuOpen);
  const toggleMenu = useUI((state) => state.toggleMenu);
  const openSearch = useUI((state) => state.openSearch);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [shopOpen, setShopOpen] = useState(false);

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

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 520);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") toggleMenu(false);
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
  }, [open, toggleMenu]);

  useEffect(() => {
    toggleMenu(false);
  }, [pathname, toggleMenu]);

  const close = () => toggleMenu(false);
  const launchSearch = () => {
    close();
    window.setTimeout(openSearch, 180);
  };
  const isActive = (href: string) => {
    const target = href.split("?")[0];
    return path === target || (target !== "/" && path.startsWith(`${target}/`));
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label={translations.header.closeMenu[locale]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={close}
            className="fixed inset-0 z-[400] cursor-default bg-black/70"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={locale === "ar" ? "القائمة الرئيسية" : "Menu principal"}
            initial={{ x: locale === "ar" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: locale === "ar" ? "100%" : "-100%" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-y-0 start-0 z-[500] flex w-[min(20rem,calc(100vw-3rem))] flex-col overflow-hidden bg-ivory shadow-deep"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
          >
            <div className="flex h-[4.375rem] shrink-0 items-center border-b border-forest/10 bg-white">
              <button
                type="button"
                onClick={launchSearch}
                className="flex h-full min-w-0 flex-1 items-center justify-between gap-3 px-5 text-start text-[0.78rem] font-medium text-muted transition-colors duration-300 hover:text-forest"
              >
                <span className="truncate">{locale === "ar" ? "ابحث في المتجر" : "Rechercher dans le catalogue"}</span>
                <IconSearch className="shrink-0 text-forest" width={22} height={22} strokeWidth={1.45} />
              </button>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label={translations.header.closeMenu[locale]}
                className="grid size-12 shrink-0 place-items-center border-s border-forest/10 text-forest transition-colors duration-300 hover:bg-forest-tint"
              >
                <IconClose width={22} height={22} />
              </button>
            </div>

            <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]" aria-label={locale === "ar" ? "التنقل" : "Navigation mobile"}>
              <ul>
                <li className="border-b border-forest/10">
                  <Link href={localePath(locale, "/")} onClick={close} className={cx("flex min-h-[3.35rem] items-center px-5 py-3 text-[0.82rem] font-medium transition-colors duration-300 hover:bg-forest-tint hover:text-forest", path === "/" ? "bg-gold-pale/65 text-forest" : "text-ink")}>
                    {locale === "ar" ? "الرئيسية" : "Accueil"}
                  </Link>
                </li>

                <li className="border-b border-forest/10">
                  <div className={cx("flex items-stretch transition-colors duration-300", path === "/boutique" ? "bg-gold-pale/65 text-forest" : "text-ink hover:bg-forest-tint hover:text-forest")}>
                    <Link href={localePath(locale, "/boutique")} onClick={close} className="flex min-h-[3.35rem] min-w-0 flex-1 items-center px-5 py-3 text-[0.82rem] font-medium">
                      {locale === "ar" ? "المتجر" : "Boutique"}
                    </Link>
                    <button type="button" onClick={() => setShopOpen((value) => !value)} aria-expanded={shopOpen} aria-controls="mobile-shop-submenu" aria-label={locale === "ar" ? "عرض فئات المتجر" : "Afficher les catégories de la boutique"} className="grid w-14 shrink-0 place-items-center border-s border-forest/10 text-gold-dark">
                      <IconChevron width={17} height={17} className={cx("transition-transform duration-500 rtl:rotate-180", shopOpen && "rotate-90 rtl:rotate-90")} />
                    </button>
                  </div>
                  <AnimatePresence initial={false}>
                    {shopOpen && (
                      <motion.ul id="mobile-shop-submenu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.42, ease: EASE }} className="overflow-hidden border-t border-forest/10 bg-cream/55">
                        {shopLinks.map((item) => (
                          <li key={item.href}>
                            <Link href={localePath(locale, item.href)} onClick={close} className={cx("flex min-h-11 items-center py-2.5 ps-8 pe-5 text-[0.76rem] transition-colors duration-300 hover:bg-white/70 hover:text-forest", isActive(item.href) ? "font-semibold text-forest" : "text-ink-soft")}>
                              <span aria-hidden className="me-3 size-1 rotate-45 bg-gold" />
                              {item[locale]}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>

                {houseLinks.map((item) => (
                  <li key={item.fr} className="border-b border-forest/10">
                    <Link href={localePath(locale, item.href)} onClick={close} className="flex min-h-[3.35rem] items-center px-5 py-3 text-[0.82rem] font-medium text-ink transition-colors duration-300 hover:bg-forest-tint hover:text-forest">
                      {item[locale]}
                    </Link>
                  </li>
                ))}

                <li className="border-b border-forest/10">
                  <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" onClick={close} className="flex min-h-[3.35rem] items-center gap-3 px-5 py-3 text-[0.82rem] font-medium text-forest transition-colors duration-300 hover:bg-forest-tint">
                    <IconWhatsapp width={18} height={18} />
                    {locale === "ar" ? "واتساب" : "WhatsApp"}
                  </a>
                </li>
              </ul>
            </nav>

            <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-forest/10 bg-cream/55 p-4">
              <Link href={localePath("fr", path)} onClick={close} className={cx("grid min-h-10 place-items-center border border-forest/15 text-xs transition-colors", locale === "fr" ? "bg-forest text-white" : "bg-white/55 text-forest")}>FR</Link>
              <Link href={localePath("ar", path)} onClick={close} className={cx("grid min-h-10 place-items-center border border-forest/15 text-xs transition-colors", locale === "ar" ? "bg-forest text-white" : "bg-white/55 text-forest")}>العربية</Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
