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

const EASE = [0.16, 1, 0.3, 1] as const;

/** Suggestions de recherche — noms propres, identiques dans les deux langues. */
const SUGGESTIONS = [
  "RiiFFS", "Nusuk", "Riviera de Milán", "Gulf Orchid", "Maison Asrar",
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={close}
            className="fixed inset-0 z-[190] bg-forest-deep/55 backdrop-blur-[3px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={l.ariaDialog[locale]}
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.62, ease: EASE }}
            className="fixed inset-x-0 top-0 z-[200] max-h-[92dvh] overflow-y-auto overscroll-contain bg-[#fffdf7] shadow-deep [-webkit-overflow-scrolling:touch]"
            style={{ paddingTop: "env(safe-area-inset-top)" }}
          >
            <div className="shell py-6 sm:py-8">
              <div className="flex items-center gap-3 rounded-xl border-2 border-wine/25 bg-white px-4 py-2 shadow-sm focus-within:border-wine">
                <IconSearch className="shrink-0 text-wine" width={24} height={24} strokeWidth={1.7} />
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
                  className="min-h-12 w-full bg-transparent text-base font-medium text-forest-deep placeholder:text-muted focus:outline-none sm:text-lg"
                />
                <button
                  onClick={close}
                  aria-label={l.close[locale]}
                  className="grid size-10 shrink-0 place-items-center text-ink-soft transition-colors hover:text-forest"
                >
                  <IconClose />
                </button>
              </div>

              {q.trim().length < 2 ? (
                <div className="grid gap-10 py-8 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow">{l.frequent[locale]}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {SUGGESTIONS.map((s) => (
                        <li key={s}>
                          <button
                            onClick={() => setQ(s)}
                            className="inline-flex h-8 items-center rounded-pill border border-forest/15 px-3.5 text-2xs text-ink-soft transition-colors hover:border-forest hover:bg-forest hover:text-cream"
                          >
                            {s}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow">{l.quickAccess[locale]}</p>
                    <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                      {l.quickLinks.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={localePath(locale, item.href)}
                            onClick={close}
                            className="block py-1 text-ink-soft transition-colors hover:text-gold-dark"
                          >
                            {item.label[locale]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="grid gap-10 py-8 lg:grid-cols-[1fr_18rem]">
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
                      <ul className="mt-4 divide-y divide-forest/8">
                        {results.map((p, i) => (
                          <li key={p.slug}>
                            <Link
                              href={localePath(locale, `/parfum/${p.slug}`)}
                              onClick={close}
                              onMouseEnter={() => setCursor(i)}
                              className={cx(
                                "flex items-center gap-4 px-2 py-3 transition-colors",
                                i === cursor ? "bg-cream" : "hover:bg-cream/60",
                              )}
                            >
                              <Image
                                src={p.images.card}
                                alt=""
                                width={120}
                                height={150}
                                className="h-16 w-[3.25rem] shrink-0 object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-gold-dark">
                                  {p.house.replace(/-/g, " ")}
                                </p>
                                <p className="truncate font-display text-[1.2rem] font-light text-forest-deep">
                                  {p.name}
                                </p>
                                <p className="truncate text-2xs text-muted">
                                  {p.familyLabel}
                                  {p.inspiredBy &&
                                    ` · ${l.inspiredByShort[locale]} ${p.inspiredBy}`}
                                </p>
                              </div>
                              <span className="tnum shrink-0 text-sm">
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
                        className="mt-6 inline-block text-2xs uppercase tracking-[0.18em] text-gold-dark link-underline"
                      >
                        {l.seeAll[locale]} →
                      </Link>
                    )}
                  </div>

                  {(matchedHouses.length > 0 || matchedDesigners.length > 0) && (
                    <aside className="space-y-8 border-forest/8 lg:border-l lg:pl-8">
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
                                  href={localePath(locale, `/inspirations/${d.slug}`)}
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
