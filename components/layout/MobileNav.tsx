"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getLocaleFromPathname, localePath, stripLocaleFromPath } from "@/lib/locale";
import { CONTACT, primaryNav } from "@/lib/nav";
import { useUI } from "@/lib/store";
import { translateNavLabel, translations } from "@/lib/translation";
import { cx } from "@/lib/utils";
import { IconChevron, IconClose, IconSearch, IconWhatsapp } from "@/components/ui/Icons";

const EASE = [0.19, 1, 0.22, 1] as const;

const ibraqGenderLinks = [
  { value: "homme", fr: "Homme", ar: "رجال" },
  { value: "femme", fr: "Femme", ar: "نساء" },
  { value: "unisexe", fr: "Unisexe", ar: "للجنسين" },
] as const;

export function MobileNav() {
  const pathname = usePathname();
  const path = stripLocaleFromPath(pathname);
  const locale = getLocaleFromPathname(pathname);
  const open = useUI((state) => state.menuOpen);
  const toggleMenu = useUI((state) => state.toggleMenu);
  const openSearch = useUI((state) => state.openSearch);
  const [ibraqOpen, setIbraqOpen] = useState(path.startsWith("/ibraq"));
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

  useEffect(() => {
    if (open) setIbraqOpen(path.startsWith("/ibraq"));
  }, [open, path]);

  const close = () => toggleMenu(false);
  const launchSearch = () => {
    close();
    window.setTimeout(openSearch, 180);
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
            transition={{ duration: 0.5, ease: EASE }}
            onClick={close}
            className="fixed inset-0 z-[400] cursor-default bg-black/70 xl:hidden"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={locale === "ar" ? "القائمة الرئيسية" : "Menu principal"}
            initial={{ x: locale === "ar" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: locale === "ar" ? "100%" : "-100%" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-y-0 start-0 z-[500] flex w-[min(18.75rem,calc(100vw-3.5rem))] flex-col overflow-hidden bg-ivory shadow-deep xl:hidden"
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
                {primaryNav.map((item) => {
                  const active = path === item.href || (item.href !== "/" && path.startsWith(`${item.href}/`));

                  if (item.label === "IBRAQ") {
                    return (
                      <li key={item.label} className="border-b border-forest/10">
                        <button
                          type="button"
                          onClick={() => setIbraqOpen((value) => !value)}
                          aria-expanded={ibraqOpen}
                          className={cx(
                            "flex min-h-[3.35rem] w-full items-center justify-between gap-3 px-5 py-3 text-start text-[0.82rem] font-semibold tracking-[0.05em] transition-colors duration-300 hover:bg-forest-tint hover:text-forest",
                            active ? "bg-gold-pale/65 text-forest" : "text-ink",
                          )}
                        >
                          <span>IBRAQ</span>
                          <IconChevron width={17} height={17} className={cx("transition-transform duration-500 ease-[var(--ease-expo)]", ibraqOpen && "rotate-90")} />
                        </button>
                        <AnimatePresence initial={false}>
                          {ibraqOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.38, ease: EASE }}
                              className="overflow-hidden bg-cream/60"
                            >
                              {ibraqGenderLinks.map((gender) => (
                                <li key={gender.value}>
                                  <Link
                                    href={localePath(locale, `/ibraq?genre=${gender.value}`)}
                                    onClick={close}
                                    className="flex min-h-12 items-center border-t border-forest/8 px-8 text-[0.78rem] text-ink-soft transition-colors duration-300 hover:bg-forest hover:text-white"
                                  >
                                    {gender[locale]}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  }

                  return (
                    <li key={item.label} className="border-b border-forest/10">
                      <Link
                        href={localePath(locale, item.href)}
                        onClick={close}
                        className={cx(
                          "flex min-h-[3.35rem] items-center px-5 py-3 text-[0.82rem] font-medium transition-colors duration-300 hover:bg-forest-tint hover:text-forest",
                          active ? "bg-gold-pale/65 text-forest" : "text-ink",
                        )}
                      >
                        {translateNavLabel(item.label, locale)}
                      </Link>
                    </li>
                  );
                })}
                <li className="border-b border-forest/10">
                  <a
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                    className="flex min-h-[3.35rem] items-center gap-3 px-5 py-3 text-[0.82rem] font-semibold text-forest transition-colors duration-300 hover:bg-forest hover:text-white"
                  >
                    <IconWhatsapp width={18} height={18} />
                    WhatsApp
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
