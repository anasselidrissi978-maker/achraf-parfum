"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CONTACT, primaryNav } from "@/lib/nav";
import { useUI } from "@/lib/store";
import { cx } from "@/lib/utils";
import { getLocaleFromPathname, localePath, stripLocaleFromPath } from "@/lib/locale";
import {
  translateColumnTitle,
  translateNavLabel,
  translations,
} from "@/lib/translation";
import { IconChevron, IconClose, IconWhatsapp } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";

const EASE = [0.16, 1, 0.3, 1] as const;

export function MobileNav() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const localPath = stripLocaleFromPath(pathname);
  const open = useUI((s) => s.menuOpen);
  const toggle = useUI((s) => s.toggleMenu);
  const [section, setSection] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-100 flex flex-col bg-ivory lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-forest/10 px-5 py-4">
            <Logo
              variant="inline"
              href={localePath(locale, "/")}
              className="text-[0.58rem] text-forest-deep"
            />
            <button
              onClick={() => toggle(false)}
              aria-label={translations.header.closeMenu[locale]}
              className="grid size-10 place-items-center text-forest-deep"
            >
              <IconClose />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Navigation mobile">
            <ul className="space-y-1">
              {primaryNav.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.045, duration: 0.6, ease: EASE }}
                  className="border-b border-forest/8"
                >
                  {item.columns ? (
                    <>
                      <button
                        onClick={() => setSection(section === item.label ? null : item.label)}
                        aria-expanded={section === item.label}
                        className="flex w-full items-center justify-between py-4"
                      >
                        <span className="font-display text-[1.6rem] font-light text-forest-deep">
                          {translateNavLabel(item.label, locale)}
                        </span>
                        <IconChevron
                          className={cx(
                            "text-gold transition-transform duration-500 ease-[var(--ease-expo)]",
                            section === item.label ? "rotate-90" : "rotate-0",
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {section === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-6 pb-6">
                              <Link
                                href={localePath(locale, item.href)}
                                onClick={() => toggle(false)}
                                className="link-underline inline-block text-2xs uppercase tracking-[0.18em] text-gold-dark"
                              >
                                {translations.header.viewAll[locale]} →
                              </Link>
                              {item.columns.map((col) => (
                                <div key={col.title}>
                                  <p className="eyebrow">
                                    {translateColumnTitle(col.title, locale)}
                                  </p>
                                  <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                                    {col.links.map((l) => (
                                      <li key={l.href}>
                                        <Link
                                          href={localePath(locale, l.href)}
                                          onClick={() => toggle(false)}
                                          className="block py-1 text-sm text-ink-soft"
                                        >
                                          {l.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={localePath(locale, item.href)}
                      onClick={() => toggle(false)}
                      className="block py-4 font-display text-[1.6rem] font-light text-forest-deep"
                    >
                      {translateNavLabel(item.label, locale)}
                    </Link>
                  )}
                </motion.li>
              ))}
            </ul>

            <div className="mt-10 space-y-3 text-sm">
              <Link
                href={localePath(locale, "/compte")}
                onClick={() => toggle(false)}
                className="block text-ink-soft"
              >
                {translations.header.account[locale]}
              </Link>
              <Link
                href={localePath(locale, "/favoris")}
                onClick={() => toggle(false)}
                className="block text-ink-soft"
              >
                {translations.header.favorites[locale]}
              </Link>
              <Link href={localePath(locale, "/faq")} onClick={() => toggle(false)} className="block text-ink-soft">
                {translations.header.help[locale]} & FAQ
              </Link>
            </div>
          </nav>

          <div className="border-t border-forest/10 bg-cream/60 px-5 py-5">
            <div className="mb-4 flex items-center justify-center gap-3 text-2xs uppercase tracking-[0.14em] text-forest-deep">
              <Link
                href={localePath("fr", localPath)}
                onClick={() => toggle(false)}
                className={cx(
                  "transition-colors hover:text-gold-dark",
                  locale === "fr" ? "text-forest-deep" : "text-forest-deep/60",
                )}
              >
                FR
              </Link>
              <span className="text-forest-deep/40">|</span>
              <Link
                href={localePath("ar", localPath)}
                onClick={() => toggle(false)}
                className={cx(
                  "transition-colors hover:text-gold-dark",
                  locale === "ar" ? "text-forest-deep" : "text-forest-deep/60",
                )}
              >
                العربية
              </Link>
            </div>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2.5 bg-forest text-2xs uppercase tracking-[0.18em] text-cream"
            >
              <IconWhatsapp width={17} height={17} />
              {translations.header.whatsappCta[locale]}
            </a>
            <p className="mt-3 text-center text-2xs text-muted">{CONTACT.address}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
