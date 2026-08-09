"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { useUI } from "@/lib/store";
import { translations } from "@/lib/translation";
import { cx, fold, formatPrice } from "@/lib/utils";
import { IconClose, IconSearch } from "@/components/ui/Icons";

const EASE = [0.19, 1, 0.22, 1] as const;

const SUGGESTIONS = [
  "IBRAQ",
  "Gissah",
  "RiiFFS",
  "Nusuk",
  "Riviera de Milán",
  "Gulf Orchid",
  "Maison Asrar",
];

export function SearchOverlay({
  products,
}: {
  products: Product[];
}) {
  const locale = getLocaleFromPathname(usePathname());
  const l = translations.search;

  const open = useUI((s) => s.searchOpen);
  const close = useUI((s) => s.closeSearch);

  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const searchIndex = useMemo(() => {
    return products.map((p) => ({
      p,
      hay: fold(
        [
          p.name,
          p.house,
          p.brandName ?? "",
          p.categoryLabel ?? "",
          p.familyLabel ?? "",
          p.gender ?? "",
          p.inspiredBy ?? "",
          p.inspiredHouse ?? "",
          p.concentrationLabel ?? "",
          ...(p.notes?.top ?? []),
          ...(p.notes?.heart ?? []),
          ...(p.notes?.base ?? []),
          ...(p.seasons ?? []),
        ].join(" "),
      ),
      name: fold(p.name),
      insp: fold(
        `${p.inspiredBy ?? ""} ${p.inspiredHouse ?? ""}`,
      ),
    }));
  }, [products]);

  const results = useMemo(() => {
    const needle = fold(q.trim());

    if (needle.length < 2) {
      return [];
    }

    const terms = needle.split(/\s+/);

    return searchIndex
      .map((entry) => {
        let score = 0;

        for (const term of terms) {
          if (!entry.hay.includes(term)) {
            return null;
          }

          if (entry.name.startsWith(term)) {
            score += 12;
          } else if (entry.name.includes(term)) {
            score += 8;
          }

          if (entry.insp.includes(term)) {
            score += 6;
          }

          score += 1;
        }

        return {
          p: entry.p,
          score,
        };
      })
      .filter(
        (
          entry,
        ): entry is {
          p: Product;
          score: number;
        } => entry !== null,
      )
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((entry) => entry.p);
  }, [q, searchIndex]);

  const houses = useMemo(() => {
    const map = new Map<
      string,
      {
        slug: string;
        name: string;
        count: number;
      }
    >();

    products.forEach((product) => {
      const slug = product.house;
      const existing = map.get(slug);

      if (existing) {
        existing.count += 1;
      } else {
        map.set(slug, {
          slug,
          name:
            product.brandName ||
            product.house.replace(/-/g, " "),
          count: 1,
        });
      }
    });

    return Array.from(map.values());
  }, [products]);

  const matchedHouses = useMemo(() => {
    const needle = fold(q.trim());

    if (needle.length < 2) {
      return [];
    }

    return houses
      .filter((house) =>
        fold(house.name).includes(needle),
      )
      .slice(0, 3);
  }, [q, houses]);

  const designers = useMemo(() => {
    const map = new Map<
      string,
      {
        slug: string;
        name: string;
        count: number;
      }
    >();

    products.forEach((product) => {
      if (!product.inspiredBy) {
        return;
      }

      const slug =
        product.inspiredSlug ||
        fold(product.inspiredBy)
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");

      const existing = map.get(slug);

      if (existing) {
        existing.count += 1;
      } else {
        map.set(slug, {
          slug,
          name: product.inspiredBy,
          count: 1,
        });
      }
    });

    return Array.from(map.values());
  }, [products]);

  const matchedDesigners = useMemo(() => {
    const needle = fold(q.trim());

    if (needle.length < 2) {
      return [];
    }

    return designers
      .filter((designer) =>
        fold(designer.name).includes(needle),
      )
      .slice(0, 4);
  }, [q, designers]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);

      return () => {
        window.clearTimeout(timer);
      };
    }

    setQ("");
    setCursor(0);
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();

        setCursor((current) =>
          Math.min(
            Math.max(results.length - 1, 0),
            current + 1,
          ),
        );
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();

        setCursor((current) =>
          Math.max(0, current - 1),
        );
      }

      if (
        event.key === "Enter" &&
        results[cursor]
      ) {
        const product = results[cursor];

        close();

        router.push(
          localePath(
            locale,
            `/parfum/${product.slug}`,
          ),
        );
      }
    };

    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener(
        "keydown",
        onKey,
      );
    };
  }, [
    open,
    close,
    results,
    cursor,
    router,
    locale,
  ]);

  useEffect(() => {
    if (!open) {
      return;
    }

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

    return () => {
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.width = previous.width;
      body.style.overflow = previous.overflow;
      html.style.overflow = previous.htmlOverflow;

      window.scrollTo(0, scrollY);
    };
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
            transition={{
              duration: 0.5,
              ease: EASE,
            }}
            onClick={close}
            className="fixed inset-0 z-[400] cursor-default bg-black/70"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={l.ariaDialog[locale]}
            initial={{
              x:
                locale === "ar"
                  ? "100%"
                  : "-100%",
            }}
            animate={{ x: 0 }}
            exit={{
              x:
                locale === "ar"
                  ? "100%"
                  : "-100%",
            }}
            transition={{
              duration: 0.5,
              ease: EASE,
            }}
            className="fixed inset-y-0 start-0 z-[500] w-[min(18.75rem,calc(100vw-3.5rem))] overflow-y-auto overscroll-contain bg-ivory shadow-deep sm:w-[min(32rem,calc(100vw-4rem))] [-webkit-overflow-scrolling:touch]"
            style={{
              paddingTop:
                "env(safe-area-inset-top)",
              paddingBottom:
                "env(safe-area-inset-bottom)",
            }}
          >
            <div>
              <div className="sticky top-0 z-10 flex h-[4.375rem] items-center gap-3 border-b border-forest/10 bg-white px-4 focus-within:border-gold">
                <IconSearch
                  className="shrink-0 text-forest"
                  width={23}
                  height={23}
                  strokeWidth={1.45}
                />

                <input
                  ref={inputRef}
                  value={q}
                  onChange={(event) => {
                    setQ(event.target.value);
                    setCursor(0);
                  }}
                  type="search"
                  placeholder={
                    l.placeholder[locale]
                  }
                  aria-label={
                    l.ariaLabel[locale]
                  }
                  className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-medium text-forest-deep placeholder:text-[0.78rem] placeholder:font-normal placeholder:text-muted focus:outline-none"
                />

                <button
                  type="button"
                  onClick={close}
                  aria-label={l.close[locale]}
                  className="grid size-11 shrink-0 place-items-center text-forest transition-colors duration-300 hover:bg-forest-tint"
                >
                  <IconClose
                    width={21}
                    height={21}
                  />
                </button>
              </div>

              {q.trim().length < 2 ? (
                <div className="grid gap-9 px-5 py-7 sm:px-7">
                  <div>
                    <p className="eyebrow">
                      {l.frequent[locale]}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {SUGGESTIONS.map(
                        (suggestion) => (
                          <li key={suggestion}>
                            <button
                              type="button"
                              onClick={() =>
                                setQ(
                                  suggestion,
                                )
                              }
                              className="inline-flex min-h-9 items-center border border-forest/15 bg-white/55 px-3.5 text-2xs text-ink-soft transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-cream"
                            >
                              {suggestion}
                            </button>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>

                  <div>
                    <p className="eyebrow">
                      {l.quickAccess[locale]}
                    </p>

                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
                      {l.quickLinks.map(
                        (item) => (
                          <li
                            key={item.href}
                          >
                            <Link
                              href={localePath(
                                locale,
                                item.href,
                              )}
                              onClick={
                                close
                              }
                              className="block py-1.5 text-ink-soft transition-colors duration-300 hover:text-forest"
                            >
                              {
                                item.label[
                                  locale
                                ]
                              }
                            </Link>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="grid gap-8 px-4 py-7 sm:px-6">
                  <div>
                    <p className="eyebrow">
                      {results.length}{" "}
                      {results.length > 1
                        ? l
                            .resultCountPlural[
                              locale
                            ]
                        : l.resultCount[
                            locale
                          ]}
                    </p>

                    {results.length ===
                    0 ? (
                      <p className="mt-6 text-sm text-muted">
                        {l.noResults[
                          locale
                        ].replace(
                          "{q}",
                          q,
                        )}
                      </p>
                    ) : (
                      <ul className="mt-4 divide-y divide-forest/10 border-y border-forest/10">
                        {results.map(
                          (
                            product,
                            index,
                          ) => (
                            <li
                              key={
                                product.slug
                              }
                            >
                              <Link
                                href={localePath(
                                  locale,
                                  `/parfum/${product.slug}`,
                                )}
                                onClick={
                                  close
                                }
                                onMouseEnter={() =>
                                  setCursor(
                                    index,
                                  )
                                }
                                className={cx(
                                  "flex items-center gap-3 px-2 py-3 transition-colors duration-300",
                                  index ===
                                    cursor
                                    ? "bg-cream"
                                    : "hover:bg-cream/60",
                                )}
                              >
                                <Image
                                  src={
                                    product
                                      .images
                                      .card
                                  }
                                  alt=""
                                  width={120}
                                  height={150}
                                  className="size-16 shrink-0 bg-white object-contain"
                                />

                                <div className="min-w-0 flex-1">
                                  <p className="text-[0.65rem] uppercase tracking-[0.16em] text-gold-dark">
                                    {product.brandName ||
                                      product.house.replace(
                                        /-/g,
                                        " ",
                                      )}
                                  </p>

                                  <p className="line-clamp-2 font-display text-[1.05rem] font-normal leading-tight text-forest-deep">
                                    {
                                      product.name
                                    }
                                  </p>

                                  <p className="truncate text-2xs text-muted">
                                    {
                                      product.familyLabel
                                    }

                                    {product.inspiredBy &&
                                      ` · ${l.inspiredByShort[locale]} ${product.inspiredBy}`}
                                  </p>
                                </div>

                                <span className="tnum shrink-0 text-xs font-semibold text-forest">
                                  {formatPrice(
                                    product.price,
                                  )}
                                </span>
                              </Link>
                            </li>
                          ),
                        )}
                      </ul>
                    )}

                    {results.length >
                      0 && (
                      <Link
                        href={localePath(
                          locale,
                          `/boutique?q=${encodeURIComponent(
                            q,
                          )}`,
                        )}
                        onClick={close}
                        className="mt-6 inline-block text-2xs uppercase tracking-[0.18em] text-forest link-underline"
                      >
                        {
                          l.seeAll[
                            locale
                          ]
                        }{" "}
                        →
                      </Link>
                    )}
                  </div>

                  {(matchedHouses.length >
                    0 ||
                    matchedDesigners.length >
                      0) && (
                    <aside className="space-y-7 border-t border-forest/10 pt-6">
                      {matchedHouses.length >
                        0 && (
                        <div>
                          <p className="eyebrow">
                            {
                              l.houses[
                                locale
                              ]
                            }
                          </p>

                          <ul className="mt-3 space-y-1.5 text-sm">
                            {matchedHouses.map(
                              (house) => (
                                <li
                                  key={
                                    house.slug
                                  }
                                >
                                  <Link
                                    href={localePath(
                                      locale,
                                      `/maisons/${house.slug}`,
                                    )}
                                    onClick={
                                      close
                                    }
                                    className="text-ink-soft transition-colors hover:text-gold-dark"
                                  >
                                    {
                                      house.name
                                    }
                                  </Link>
                                </li>
                              ),
                            )}
                          </ul>
                        </div>
                      )}

                      {matchedDesigners.length >
                        0 && (
                        <div>
                          <p className="eyebrow">
                            {
                              l.designers[
                                locale
                              ]
                            }
                          </p>

                          <ul className="mt-3 space-y-1.5 text-sm">
                            {matchedDesigners.map(
                              (
                                designer,
                              ) => (
                                <li
                                  key={
                                    designer.slug
                                  }
                                >
                                  <Link
                                    href={localePath(
                                      locale,
                                      `/boutique?createur=${encodeURIComponent(
                                        designer.slug,
                                      )}`,
                                    )}
                                    onClick={
                                      close
                                    }
                                    className="text-ink-soft transition-colors hover:text-gold-dark"
                                  >
                                    {
                                      designer.name
                                    }{" "}
                                    <span className="text-faint">
                                      (
                                      {
                                        designer.count
                                      }
                                      )
                                    </span>
                                  </Link>
                                </li>
                              ),
                            )}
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