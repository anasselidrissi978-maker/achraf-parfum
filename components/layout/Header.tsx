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
  IconBag,
  IconHeart,
  IconMenu,
  IconSearch,
  IconUser,
} from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { Marquee } from "@/components/ui/misc";

const EASE = [0.16, 1, 0.3, 1] as const;

const announcements = [
  "Livraison offerte dès 500 MAD",
  "Paiement à la livraison partout au Maroc",
  "Retrait en boutique · Casablanca Gauthier",
  "Échantillon offert avec chaque commande",
];

export function Header() {
  const pathname = usePathname();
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
    setScrolled(y > 24);
    setHidden(y > 320 && y > prev && !openMenu);
  });

  useEffect(() => setOpenMenu(null), [pathname]);

  return (
    <>
      {/* Bandeau d'annonces */}
      <div className="relative z-50 bg-forest-deep text-cream/85">
        <div className="flex h-9 items-center justify-between gap-6 px-4 sm:px-8">
          <Marquee items={announcements} className="min-w-0 flex-1 sm:max-w-md" />
          <div className="hidden shrink-0 items-center gap-6 text-2xs tracking-[0.14em] lg:flex">
            <a href={CONTACT.phoneHref} className="transition-colors hover:text-gold-light">
              {CONTACT.phone}
            </a>
            <span className="h-3 w-px bg-cream/20" />
            <Link href="/faq" className="transition-colors hover:text-gold-light">
              Aide
            </Link>
            <Link href="/compte" className="transition-colors hover:text-gold-light">
              Mon compte
            </Link>
          </div>
        </div>
      </div>

      <motion.header
        onMouseLeave={() => setOpenMenu(null)}
        animate={{ y: hidden ? "-101%" : 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className={cx(
          "sticky top-0 z-60 border-b transition-[background-color,border-color,box-shadow] duration-500",
          scrolled || openMenu
            ? "border-forest/10 bg-ivory/92 shadow-whisper backdrop-blur-xl"
            : "border-transparent bg-ivory",
        )}
      >
        <div className="shell-wide">
          <div
            className={cx(
              "grid grid-cols-[auto_1fr_auto] items-center gap-4 transition-[height] duration-500",
              scrolled ? "h-[4.5rem]" : "h-[5.5rem] lg:h-[6.5rem]",
            )}
          >
            {/* Gauche : menu mobile / navigation */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => toggleMenu(true)}
                aria-label="Ouvrir le menu"
                className="grid size-10 place-items-center text-forest-deep lg:hidden"
              >
                <IconMenu />
              </button>

              <nav className="hidden lg:block" aria-label="Navigation principale">
                <ul className="flex items-center gap-7">
                  {primaryNav.map((item) => {
                    const active =
                      pathname === item.href || pathname.startsWith(item.href + "/");
                    return (
                      <li
                        key={item.label}
                        onMouseEnter={() => setOpenMenu(item.columns ? item.label : null)}
                      >
                        <Link
                          href={item.href}
                          className={cx(
                            "relative block py-3 text-2xs font-medium uppercase tracking-[0.18em] transition-colors duration-400",
                            active || openMenu === item.label
                              ? "text-forest"
                              : "text-ink-soft hover:text-forest",
                          )}
                        >
                          {item.label}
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
            </div>

            {/* Centre : logotype */}
            <div className="flex justify-center">
              <Logo
                compact={scrolled}
                className={cx(
                  "text-forest-deep transition-all duration-500",
                  scrolled ? "text-[0.72rem]" : "text-[0.82rem]",
                )}
              />
            </div>

            {/* Droite : actions */}
            <div className="flex items-center justify-end gap-0.5">
              <button
                onClick={openSearch}
                aria-label="Rechercher"
                className="grid size-10 place-items-center text-forest-deep transition-colors hover:text-gold-dark"
              >
                <IconSearch />
              </button>
              <Link
                href="/favoris"
                aria-label="Mes favoris"
                className="relative grid size-10 place-items-center text-forest-deep transition-colors hover:text-gold-dark max-sm:hidden"
              >
                <IconHeart />
                {mounted && wishCount > 0 && <Dot n={wishCount} />}
              </Link>
              <Link
                href="/compte"
                aria-label="Mon compte"
                className="grid size-10 place-items-center text-forest-deep transition-colors hover:text-gold-dark max-sm:hidden"
              >
                <IconUser />
              </Link>
              <button
                onClick={openCart}
                aria-label={`Panier${mounted && cartCount ? ` — ${cartCount} article(s)` : ""}`}
                className="relative grid size-10 place-items-center text-forest-deep transition-colors hover:text-gold-dark"
              >
                <IconBag />
                {mounted && cartCount > 0 && <Dot n={cartCount} />}
              </button>
            </div>
          </div>
        </div>

        {/* Méga-menu */}
        <AnimatePresence>
          {openMenu && (
            <MegaMenu
              key={openMenu}
              label={openMenu}
              onClose={() => setOpenMenu(null)}
            />
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}

function Dot({ n }: { n: number }) {
  return (
    <span className="tnum absolute right-1 top-1.5 grid min-w-[1.05rem] place-items-center rounded-pill bg-forest px-1 text-[0.6rem] font-medium leading-[1.05rem] text-cream">
      {n > 9 ? "9+" : n}
    </span>
  );
}

function MegaMenu({ label, onClose }: { label: string; onClose: () => void }) {
  const item = primaryNav.find((i) => i.label === label);
  if (!item?.columns) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="absolute inset-x-0 top-full hidden border-y border-forest/10 bg-ivory/97 backdrop-blur-xl lg:block"
    >
      <div className="shell grid grid-cols-[1fr_auto] gap-16 py-12">
        <div
          className={cx(
            "grid gap-12",
            item.columns.length === 1 ? "grid-cols-2" : `grid-cols-${item.columns.length}`,
          )}
        >
          {item.columns.map((col) => (
            <div key={col.title} className={item.columns!.length === 1 ? "col-span-2" : ""}>
              <p className="eyebrow">{col.title}</p>
              <ul
                className={cx(
                  "mt-5 space-y-2.5",
                  item.columns!.length === 1 && "grid grid-cols-2 gap-x-10 space-y-0 gap-y-2.5",
                )}
              >
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={onClose}
                      className="group flex items-baseline justify-between gap-4 py-0.5"
                    >
                      <span className="font-display text-[1.15rem] font-light text-forest-deep transition-colors duration-400 group-hover:text-gold-dark">
                        {l.label}
                      </span>
                      {l.hint && (
                        <span className="text-2xs text-faint">{l.hint}</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
              {col.viewAll && (
                <Link
                  href={col.viewAll.href}
                  onClick={onClose}
                  className="mt-6 inline-block text-2xs uppercase tracking-[0.18em] text-gold-dark link-underline"
                >
                  {col.viewAll.label} →
                </Link>
              )}
            </div>
          ))}
        </div>

        {item.feature && (
          <Link
            href={item.feature.href}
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
