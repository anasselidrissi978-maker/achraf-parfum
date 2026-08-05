"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNav, CONTACT } from "@/lib/nav";
import { useCart, useUI, useWishlist } from "@/lib/store";
import { cx } from "@/lib/utils";
import {
  getLocaleFromPathname,
  localePath,
  stripLocaleFromPath,
  type Locale,
} from "@/lib/locale";
import {
  translateColumnTitle,
  translateNavLabel,
  translations,
} from "@/lib/translation";
import {
  IconBag,
  IconHeart,
  IconMenu,
  IconPhone,
  IconSearch,
  IconShield,
  IconTruck,
  IconUser,
  IconWhatsapp,
} from "@/components/ui/Icons";
import { LogoCartouche } from "@/components/ui/Logo";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Nombre de colonnes du méga-menu — classes écrites en toutes lettres pour Tailwind. */
const COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

export function Header() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const localPath = stripLocaleFromPath(pathname);

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { scrollY } = useScroll();

  const openCart = useUI((s) => s.openCart);
  const openSearch = useUI((s) => s.openSearch);
  const toggleMenu = useUI((s) => s.toggleMenu);
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const wishCount = useWishlist((s) => s.slugs.length);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 380 && y > prev && !openMenu);
  });

  useEffect(() => setOpenMenu(null), [pathname]);

  return (
    <>
      {/* ---------------------------------------------------------------
          1 · Barre de service
      --------------------------------------------------------------- */}
      <div className="relative z-50 bg-forest-deep text-cream/85">
        <div className="shell-wide flex h-10 items-center justify-between gap-6">
          <ul className="flex min-w-0 items-center gap-6 text-2xs tracking-[0.14em]">
            <li className="flex shrink-0 items-center gap-2">
              <IconTruck width={15} height={15} className="text-gold-light" />
              <span className="truncate">{translations.topbar.delivery[locale]}</span>
            </li>
            <li className="hidden shrink-0 items-center gap-2 md:flex">
              <IconShield width={14} height={14} className="text-gold-light" />
              <span>{translations.topbar.cod[locale]}</span>
            </li>
          </ul>

          <div className="flex shrink-0 items-center gap-5 text-2xs tracking-[0.14em]">
            <a
              href={CONTACT.phoneHref}
              className="hidden items-center gap-2 transition-colors hover:text-gold-light sm:flex"
            >
              <IconPhone width={14} height={14} className="text-gold-light" />
              <span className="tnum" dir="ltr">
                {CONTACT.phone}
              </span>
            </a>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-gold-light"
            >
              <IconWhatsapp width={15} height={15} className="text-gold-light" />
              <span className="max-sm:sr-only">{translations.header.whatsapp[locale]}</span>
            </a>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------
          2 · Cartouche — la pièce maîtresse de l'en-tête.

          Les blocs latéraux sont en position absolue : le cartouche est
          centré sur la page, pas sur l'espace qui reste entre eux.
      --------------------------------------------------------------- */}
      <div className="relative z-40 bg-forest-deep">
        <div className="shell-wide relative flex items-center justify-center py-6 sm:py-8 lg:py-10">
          {/* Gauche : burger (mobile) · sélecteur de langue (bureau) */}
          <div className="absolute start-[var(--spacing-gutter)] top-1/2 flex -translate-y-1/2 items-center">
            <button
              onClick={() => toggleMenu(true)}
              aria-label={translations.header.openMenu[locale]}
              className="-ms-2 grid size-11 place-items-center text-cream lg:hidden"
            >
              <IconMenu />
            </button>
            <div className="hidden lg:block">
              <LocaleSwitch locale={locale} path={localPath} />
            </div>
          </div>

          {/* Centre : le cartouche */}
          <Link
            href={localePath(locale, "/")}
            aria-label="Achraf Parfum — accueil"
            className="block w-[min(88vw,22rem)] sm:w-[min(76vw,34rem)] lg:w-[min(72vw,61.25rem)]"
          >
            <LogoCartouche variant="full" className="max-lg:hidden" />
            <LogoCartouche variant="compact" className="lg:hidden" />
          </Link>

          {/* Droite : actions */}
          <div className="absolute end-[var(--spacing-gutter)] top-1/2 flex -translate-y-1/2 items-center gap-0.5">
            <button
              onClick={openSearch}
              aria-label={translations.header.search[locale]}
              className="grid size-11 place-items-center text-cream transition-colors hover:text-gold-light"
            >
              <IconSearch />
            </button>
            <Link
              href={localePath(locale, "/favoris")}
              aria-label={translations.header.favorites[locale]}
              className="relative grid size-11 place-items-center text-cream transition-colors hover:text-gold-light max-sm:hidden"
            >
              <IconHeart />
              {mounted && wishCount > 0 && <Dot n={wishCount} />}
            </Link>
            <Link
              href={localePath(locale, "/compte")}
              aria-label={translations.header.account[locale]}
              className="grid size-11 place-items-center text-cream transition-colors hover:text-gold-light max-sm:hidden"
            >
              <IconUser />
            </Link>
            <button
              onClick={openCart}
              aria-label={
                mounted && cartCount
                  ? `${translations.header.cart[locale]} — ${cartCount}`
                  : translations.header.cart[locale]
              }
              className="-me-2 relative grid size-11 place-items-center text-cream transition-colors hover:text-gold-light"
            >
              <IconBag />
              {mounted && cartCount > 0 && <Dot n={cartCount} />}
            </button>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------
          3 · Navigation — collée en haut au défilement
      --------------------------------------------------------------- */}
      <motion.header
        onMouseLeave={() => setOpenMenu(null)}
        animate={{ y: hidden ? "-101%" : 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className={cx(
          "sticky top-0 z-60 border-y border-cream/12 transition-[background-color,box-shadow] duration-500",
          scrolled || openMenu
            ? "bg-forest-deep/95 shadow-deep backdrop-blur-xl"
            : "bg-forest-deep",
        )}
      >
        <div className="shell-wide">
          <nav
            className="hidden h-14 items-center justify-center lg:flex"
            aria-label="Navigation principale"
          >
            <ul className="flex items-center gap-9">
              {primaryNav.map((item) => {
                const localizedHref = localePath(locale, item.href);
                const active =
                  pathname === localizedHref || pathname.startsWith(localizedHref + "/");
                return (
                  <li
                    key={item.label}
                    onMouseEnter={() => setOpenMenu(item.columns ? item.label : null)}
                  >
                    <Link
                      href={localizedHref}
                      className={cx(
                        "relative block py-3 text-2xs font-medium uppercase tracking-[0.18em] transition-colors duration-400",
                        active || openMenu === item.label
                          ? "text-gold-light"
                          : "text-cream/75 hover:text-gold-light",
                      )}
                    >
                      {translateNavLabel(item.label, locale)}
                      <span
                        className={cx(
                          "absolute inset-x-0 bottom-1 h-px origin-left bg-gold transition-transform duration-500 ease-[var(--ease-expo)]",
                          active || openMenu === item.label ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile : rappel des services, la navigation passe par le tiroir. */}
          <div className="flex h-11 items-center justify-center gap-2 text-2xs tracking-[0.16em] text-cream/60 lg:hidden">
            <IconTruck width={14} height={14} className="text-gold-light" />
            <span>{translations.topbar.cod[locale]}</span>
          </div>
        </div>

        {/* Méga-menu */}
        <AnimatePresence>
          {openMenu && (
            <MegaMenu
              key={openMenu}
              label={openMenu}
              locale={locale}
              onClose={() => setOpenMenu(null)}
            />
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}

/* ------------------------------------------------------------------ */

function LocaleSwitch({ locale, path }: { locale: Locale; path: string }) {
  return (
    <div className="flex items-center gap-2.5 text-2xs uppercase tracking-[0.14em]" dir="ltr">
      <Link
        href={localePath("fr", path)}
        hrefLang="fr"
        className={cx(
          "transition-colors hover:text-gold-light",
          locale === "fr" ? "text-cream" : "text-cream/55",
        )}
      >
        FR
      </Link>
      <span className="text-cream/35">|</span>
      <Link
        href={localePath("ar", path)}
        hrefLang="ar"
        lang="ar"
        className={cx(
          "transition-colors hover:text-gold-light",
          locale === "ar" ? "text-cream" : "text-cream/55",
        )}
      >
        العربية
      </Link>
    </div>
  );
}

function Dot({ n }: { n: number }) {
  return (
    <span className="tnum absolute end-1 top-1.5 grid min-w-[1.05rem] place-items-center rounded-pill bg-forest px-1 text-[0.6rem] font-medium leading-[1.05rem] text-cream">
      {n > 9 ? "9+" : n}
    </span>
  );
}

function MegaMenu({
  label,
  onClose,
  locale,
}: {
  label: string;
  onClose: () => void;
  locale: Locale;
}) {
  const item = primaryNav.find((i) => i.label === label);
  if (!item?.columns) return null;

  const single = item.columns.length === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="absolute inset-x-0 top-full hidden border-b border-forest/10 bg-ivory/97 backdrop-blur-xl lg:block"
    >
      <div className="shell grid grid-cols-[1fr_auto] gap-16 py-12">
        <div className={cx("grid gap-12", single ? "grid-cols-2" : COLS[item.columns.length])}>
          {item.columns.map((col) => (
            <div key={col.title} className={single ? "col-span-2" : ""}>
              <p className="eyebrow">{translateColumnTitle(col.title, locale)}</p>
              <ul
                className={cx(
                  "mt-5 space-y-2.5",
                  single && "grid grid-cols-2 gap-x-10 gap-y-2.5 space-y-0",
                )}
              >
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={localePath(locale, l.href)}
                      onClick={onClose}
                      className="group flex items-baseline justify-between gap-4 py-0.5"
                    >
                      <span className="font-display text-[1.15rem] font-light text-forest-deep transition-colors duration-400 group-hover:text-gold-dark">
                        {l.label}
                      </span>
                      {l.hint && <span className="text-2xs text-faint">{l.hint}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
              {col.viewAll && (
                <Link
                  href={localePath(locale, col.viewAll.href)}
                  onClick={onClose}
                  className="link-underline mt-6 inline-block text-2xs uppercase tracking-[0.18em] text-gold-dark"
                >
                  {col.viewAll.label} →
                </Link>
              )}
            </div>
          ))}
        </div>

        {item.feature && (
          <Link
            href={localePath(locale, item.feature.href)}
            onClick={onClose}
            className="group relative w-[22rem] overflow-hidden bg-forest-deep"
          >
            <Image
              src={item.feature.image}
              alt=""
              width={600}
              height={800}
              className="absolute inset-0 size-full object-cover opacity-45 transition-transform duration-[1.6s] ease-[var(--ease-expo)] group-hover:scale-105"
            />
            <div className="relative flex h-full flex-col justify-end gap-2 bg-linear-to-t from-forest-deep/90 to-transparent p-7">
              <h3 className="font-display text-[1.6rem] font-light text-cream">
                {item.feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-cream/70">{item.feature.text}</p>
              <span className="mt-2 text-2xs uppercase tracking-[0.18em] text-gold-light">
                {item.feature.cta} →
              </span>
            </div>
          </Link>
        )}
      </div>
    </motion.div>
  );
}
