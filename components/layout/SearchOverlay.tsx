"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { designers, houses, products } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { useUI } from "@/lib/store";
import { translations } from "@/lib/translation";
import { cx, fold, formatPrice } from "@/lib/utils";
import { IconClose, IconSearch } from "@/components/ui/Icons";

const EASE = [0.19, 1, 0.22, 1] as const;

/** Suggestions de recherche — noms propres, identiques dans les deux langues. */
const SUGGESTIONS = [
  "IBRAQ", "Gissah", "RiiFFS", "Nusuk", "Riviera de Milán", "Gulf Orchid", "Maison Asrar",
];

/* Index de recherche pré-calculé — nom, maison, famille, notes, inspiration. */
const index = products.map((p) => ({
  p,
  hay: fold(
    [
      p.name,
      p.house,
      p.familyLabel,
      p.gender,
      p.inspiredBy ?? "",
      p.inspiredHouse ?? "",
      p.concentrationLabel,
      ...p.notes.top,
      ...p.notes.heart,
      ...p.notes.base,
      ...p.seasons,
    ].join(" "),
  ),
  name: fold(p.name),
  insp: fold(`${p.inspiredBy ?? ""} ${p.inspiredHouse ?? ""}`),
}));

function search(q: string) {
  const needle = fold(q.trim());
  if (needle.length < 2) return [];
  const terms = needle.split(/\s+/);
  return index
    .map((e) => {
      let score = 0;
      for (const t of terms) {
        if (!e.hay.includes(t)) return null;
        if (e.name.startsWith(t)) score += 12;
        else if (e.name.includes(t)) score += 8;
        if (e.insp.includes(t)) score += 6;
        score += 1;
      }
      return { p: e.p, score };
    })
    .filter(Boolean)
    .sort((a, b) => b!.score - a!.score)
    .slice(0, 8)
    .map((x) => x!.p);
}

export function SearchOverlay() {
  const locale = getLocaleFromPathname(usePathname());
  const l = translations.search;
  const open = useUI((s) => s.searchOpen);
  const close = useUI((s) => s.closeSearch);
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => search(q), [q]);

  const matchedHouses = useMemo(() => {
    if (q.trim().length < 2) return [];
    return houses.filter((h) => fold(h.name).includes(fold(q))).slice(0, 3);
  }, [q]);

  const matchedDesigners = useMemo(() => {
    if (q.trim().length < 2) return [];
    return designers.filter((d) => fold(d.name).includes(fold(q))).slice(0, 4);
  }, [q]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 120);
    } else {
      setQ("");
      setCursor(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setCursor((c) => Math.min(results.length - 1, c + 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setCursor((c) => Math.max(0, c - 1));
      }
      if (e.key === "Enter" && results[cursor]) {
        close();
        router.push(localePath(locale, `/parfum/${results[cursor].slug}`));
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close, results, cursor, router, locale]);

  useEffect(() => {
    if (!open) return;
    const scrollY = window.scrollY; const body = document.body; const html = document.documentElement;
    const previous = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow, htmlOverflow: html.style.overflow };
    body.style.position = "fixed"; body.style.top = `-${scrollY}px`; body.style.width = "100%"; body.style.overflow = "hidden"; html.style.overflow = "hidden";
    return () => { body.style.position = previous.position; body.style.top = previous.top; body.style.width = previous.width; body.style.overflow = previous.overflow; html.style.overflow = previous.htmlOverflow; window.scrollTo(0, scrollY); };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label={l.close[locale]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={close}
            className="fixed inset-0 z-[400] cursor-default bg-black/70"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={l.ariaDialog[locale]}
            initial={{ x: locale === "ar" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: locale === "ar" ? "100%" : "-100%" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-y-0 start-0 z-[500] w-[min(18.75rem,calc(100vw-3.5rem))] overflow-y-auto overscroll-contain bg-ivory shadow-deep sm:w-[min(32rem,calc(100vw-4rem))] [-webkit-overflow-scrolling:touch]"
            style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <div>
              <div className="sticky top-0 z-10 flex h-[4.375rem] items-center gap-3 border-b border-forest/10 bg-white px-4 focus-within:border-gold">
                <IconSearch className="shrink-0 text-forest" width={23} height={23} strokeWidth={1.45} />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setCursor(0);
                  }}
                  type="search"
                  placeholder={l.placeholder[locale]}
                  aria-label={l.ariaLabel[locale]}
                  className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-medium text-forest-deep placeholder:text-[0.78rem] placeholder:font-normal placeholder:text-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label={l.close[locale]}
                  className="grid size-11 shrink-0 place-items-center text-forest transition-colors duration-300 hover:bg-forest-tint"
                >
                  <IconClose width={21} height={21} />
                </button>
              </div>

              {q.trim().length < 2 ? (
                <div className="grid gap-9 px-5 py-7 sm:px-7">
                  <div>
                    <p className="eyebrow">{l.frequent[locale]}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {SUGGESTIONS.map((s) => (
                        <li key={s}>
                          <button
                            onClick={() => setQ(s)}
                            className="inline-flex min-h-9 items-center border border-forest/15 bg-white/55 px-3.5 text-2xs text-ink-soft transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-cream"
                          >
                            {s}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow">{l.quickAccess[locale]}</p>
                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
                      {l.quickLinks.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={localePath(locale, item.href)}
                            onClick={close}
                            className="block py-1.5 text-ink-soft transition-colors duration-300 hover:text-forest"
                          >
                            {item.label[locale]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="grid gap-8 px-4 py-7 sm:px-6">
                  <div>
                    <p className="eyebrow">
                      {results.length}{" "}
                      {results.length > 1 ? l.resultCountPlural[locale] : l.resultCount[locale]}
                    </p>
                    {results.length === 0 ? (
                      <p className="mt-6 text-sm text-muted">
                        {l.noResults[locale].replace("{q}", q)}
                      </p>
                    ) : (
                      <ul className="mt-4 divide-y divide-forest/10 border-y border-forest/10">
                        {results.map((p, i) => (
                          <li key={p.slug}>
                            <Link
                              href={localePath(locale, `/parfum/${p.slug}`)}
                              onClick={close}
                              onMouseEnter={() => setCursor(i)}
                              className={cx(
                                "flex items-center gap-3 px-2 py-3 transition-colors duration-300",
                                i === cursor ? "bg-cream" : "hover:bg-cream/60",
                              )}
                            >
                              <Image
                                src={p.images.card}
                                alt=""
                                width={120}
                                height={150}
                                className="size-16 shrink-0 bg-white object-contain"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-gold-dark">
                                  {p.house.replace(/-/g, " ")}
                                </p>
                                <p className="line-clamp-2 font-display text-[1.05rem] font-normal leading-tight text-forest-deep">
                                  {p.name}
                                </p>
                                <p className="truncate text-2xs text-muted">
                                  {p.familyLabel}
                                  {p.inspiredBy &&
                                    ` · ${l.inspiredByShort[locale]} ${p.inspiredBy}`}
                                </p>
                              </div>
                              <span className="tnum shrink-0 text-xs font-semibold text-forest">
                                {formatPrice(p.price)}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    {results.length > 0 && (
                      <Link
                        href={localePath(locale, `/boutique?q=${encodeURIComponent(q)}`)}
                        onClick={close}
                        className="mt-6 inline-block text-2xs uppercase tracking-[0.18em] text-forest link-underline"
                      >
                        {l.seeAll[locale]} →
                      </Link>
                    )}
                  </div>

                  {(matchedHouses.length > 0 || matchedDesigners.length > 0) && (
                    <aside className="space-y-7 border-t border-forest/10 pt-6">
                      {matchedHouses.length > 0 && (
                        <div>
                          <p className="eyebrow">{l.houses[locale]}</p>
                          <ul className="mt-3 space-y-1.5 text-sm">
                            {matchedHouses.map((h) => (
                              <li key={h.slug}>
                                <Link
                                  href={localePath(locale, `/maisons/${h.slug}`)}
                                  onClick={close}
                                  className="text-ink-soft transition-colors hover:text-gold-dark"
                                >
                                  {h.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {matchedDesigners.length > 0 && (
                        <div>
                          <p className="eyebrow">{l.designers[locale]}</p>
                          <ul className="mt-3 space-y-1.5 text-sm">
                            {matchedDesigners.map((d) => (
                              <li key={d.slug}>
                                <Link
                                  href={localePath(locale, `/boutique?createur=${encodeURIComponent(d.slug)}`)}
                                  onClick={close}
                                  className="text-ink-soft transition-colors hover:text-gold-dark"
                                >
                                  {d.name}{" "}
                                  <span className="text-faint">({d.count})</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </aside>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
