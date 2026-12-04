"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/lib/types";
import { localePath, type Locale } from "@/lib/locale";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { CATALOG_PAGE_SIZE } from "@/lib/catalog-pagination";
import { shopCopy } from "@/lib/translation";
import { hasPrice } from "@/lib/perfume";
import { matchesProductSearch, matchesSearchFields } from "@/lib/product-search";
import { cx, genderLabel } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import {
  IconClose,
  IconFilter,
  IconGrid,
  IconList,
  IconSearch,
} from "@/components/ui/Icons";
import { Drawer } from "@/components/ui/Overlay";
import { EmptyState } from "@/components/ui/misc";
import { ProductCard, ProductGrid } from "@/components/product/ProductCard";
import { trackEcommerce } from "@/lib/ecommerce";

const EASE = [0.16, 1, 0.3, 1] as const;
const SORT_IDS = ["pertinence", "nouveau", "prix-asc", "prix-desc"] as const;

const PRICE_BANDS = [
  { id: "0-300" as const, min: 0, max: 299 },
  { id: "300-400" as const, min: 300, max: 400 },
  { id: "400-500" as const, min: 400, max: 500 },
  { id: "500+" as const, min: 500, max: Infinity },
];

const GENDERS = ["homme", "femme", "mixte"] as const;
const SEASONS = ["Printemps", "Été", "Automne", "Hiver"] as const;
const CONCENTRATIONS = ["extrait", "edp"] as const;

type FacetOption = { slug: string; label: string };

const familySlug = (tag: string) =>
  tag.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const hasFamilyTag = (p: Product, slug: string) =>
  p.familyTags.some((tag) => familySlug(tag) === slug);

/** Un produit sans prix renseigné n'entre dans aucune tranche de prix. */
const inPriceBand = (p: Product, band: { min: number; max: number }) =>
  hasPrice(p) && p.price >= band.min && p.price <= band.max;

function productFacets(products: Product[]) {
  const houses = new Map<string, FacetOption>();
  const families = new Map<string, FacetOption>();
  const designers = new Map<string, FacetOption>();

  products.forEach((product) => {
    houses.set(product.house, {
      slug: product.house,
      label: product.brandName || product.house.replaceAll("-", " "),
    });

    product.familyTags.forEach((tag) => {
      const slug = familySlug(tag);
      families.set(slug, { slug, label: tag });
    });

    if (product.inspiredSlug) {
      designers.set(product.inspiredSlug, {
        slug: product.inspiredSlug,
        label: product.inspiredHouse || product.inspiredBy || product.inspiredSlug.replaceAll("-", " "),
      });
    }
  });

  const byLabel = (a: FacetOption, b: FacetOption) => a.label.localeCompare(b.label, "fr");
  return {
    houses: Array.from(houses.values()).sort(byLabel),
    families: Array.from(families.values()).sort(byLabel),
    designers: Array.from(designers.values()).sort(byLabel),
  };
}

type Filters = {
  q: string;
  genre: string[];
  maison: string[];
  famille: string[];
  createur: string[];
  prix: string[];
  saison: string[];
  concentration: string[];
  inspiration: boolean;
  promo: boolean;
  nouveau: boolean;
  dispo: boolean;
};

const EMPTY: Filters = {
  q: "",
  genre: [],
  maison: [],
  famille: [],
  createur: [],
  prix: [],
  saison: [],
  concentration: [],
  inspiration: false,
  promo: false,
  nouveau: false,
  dispo: false,
};

function readParams(sp: URLSearchParams): Filters {
  const list = (k: string) => sp.get(k)?.split(",").filter(Boolean) ?? [];
  return {
    q: sp.get("q") ?? "",
    genre: list("genre"),
    maison: list("maison"),
    famille: list("famille"),
    createur: list("createur"),
    prix: list("prix"),
    saison: list("saison"),
    concentration: list("concentration"),
    inspiration: sp.get("inspiration") === "1",
    promo: sp.get("promo") === "1",
    nouveau: sp.get("nouveau") === "1",
    dispo: sp.get("dispo") === "1",
  };
}

export function ShopClient({
  allProducts,
  title,
  intro,
  lockedHouse,
  lockedDesigner,
  locale = "fr",
  seoPagination = false,
  currentPage = 1,
}: {
  allProducts: Product[];
  title?: string;
  intro?: string;
  lockedHouse?: string;
  lockedDesigner?: string;
  locale?: Locale;
  seoPagination?: boolean;
  currentPage?: number;
}) {
  const sp = useSearchParams();
  const router = useRouter();
  const c = shopCopy;
  const tr = (obj: { fr: string; ar: string }) => obj[locale];

  const SORTS = (PRICES_PUBLISHED ? SORT_IDS : SORT_IDS.filter((s) => !s.startsWith("prix-"))).map(
    (id) => ({ id, label: (c.sorts as Record<string, { fr: string; ar: string }>)[id]?.[locale] ?? id }),
  );

  const [filters, setFilters] = useState<Filters>(() => readParams(new URLSearchParams(sp.toString())));
  const [sort, setSort] = useState<string>(sp.get("tri") ?? "pertinence");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [loadMorePage, setLoadMorePage] = useState(1);
  const [drawer, setDrawer] = useState(false);

  const facets = useMemo(() => productFacets(allProducts), [allProducts]);

  useEffect(() => {
    setFilters(readParams(new URLSearchParams(sp.toString())));
    setSort(sp.get("tri") ?? "pertinence");
    setLoadMorePage(1);
  }, [sp]);

  const toggle = useCallback(
    (key: keyof Filters, value: string) =>
      setFilters((f) => {
        const arr = f[key] as string[];
        return {
          ...f,
          [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
        };
      }),
    [],
  );

  useEffect(() => setLoadMorePage(1), [filters, sort]);

  const filtered = useMemo(() => {
    let out = allProducts.filter((p) => {
      if (filters.genre.length && !filters.genre.includes(p.gender)) return false;
      if (filters.maison.length && !filters.maison.some((value) =>
        matchesSearchFields([p.house, p.brandName], value))) return false;
      if (filters.famille.length && !filters.famille.some((value) => hasFamilyTag(p, value))) return false;
      if (filters.createur.length && !filters.createur.some((value) =>
        matchesSearchFields([p.inspiredSlug, p.inspiredBy, p.inspiredHouse], value))) return false;
      if (filters.concentration.length && !filters.concentration.includes(p.concentration))
        return false;
      if (filters.inspiration && !p.inspiredSlug) return false;
      if (filters.saison.length && !filters.saison.some((s) => p.seasons.includes(s)))
        return false;
      if (filters.prix.length) {
        const ok = filters.prix.some((id) => {
          const b = PRICE_BANDS.find((x) => x.id === id);
          return b ? inPriceBand(p, b) : false;
        });
        if (!ok) return false;
      }
      if (filters.promo && !p.compareAt) return false;
      if (filters.nouveau && !p.isNew) return false;
      if (filters.dispo && p.status === "soon") return false;
      if (!matchesProductSearch(p, filters.q)) return false;
      return true;
    });

    out = [...out].sort((a, b) => {
      switch (sort) {
        case "nouveau": return Number(b.isNew) - Number(a.isNew) || a.name.localeCompare(b.name, "fr");
        case "prix-asc": return Number(hasPrice(b)) - Number(hasPrice(a)) || a.price - b.price;
        case "prix-desc": return Number(hasPrice(b)) - Number(hasPrice(a)) || b.price - a.price;
        default: return 0;
      }
    });

    return out;
  }, [allProducts, filters, sort]);

  const activeCount =
    filters.genre.length + filters.maison.length + filters.famille.length +
    filters.createur.length + filters.prix.length + filters.saison.length +
    filters.concentration.length +
    (filters.inspiration ? 1 : 0) + (filters.promo ? 1 : 0) +
    (filters.nouveau ? 1 : 0) + (filters.dispo ? 1 : 0);
  const showSeoPages = seoPagination && activeCount === 0 && !filters.q && sort === "pertinence";
  const pageCount = Math.max(1, Math.ceil(filtered.length / CATALOG_PAGE_SIZE));
  const visible = useMemo(() => showSeoPages
    ? filtered.slice((currentPage - 1) * CATALOG_PAGE_SIZE, currentPage * CATALOG_PAGE_SIZE)
    : filtered.slice(0, loadMorePage * CATALOG_PAGE_SIZE),
  [showSeoPages, filtered, currentPage, loadMorePage]);
  const hasMore = !showSeoPages && visible.length < filtered.length;

  useEffect(() => {
    const shownNow = showSeoPages ? visible : visible.slice((loadMorePage - 1) * CATALOG_PAGE_SIZE);
    if (!shownNow.length) return;
    let sent = false;
    const send = () => {
      if (!sent) sent = trackEcommerce("view_item_list", shownNow.map((product) => ({ product, quantity: 1 })));
    };
    send();
    window.addEventListener("achraf:analytics-ready", send);
    return () => window.removeEventListener("achraf:analytics-ready", send);
  }, [visible, showSeoPages, loadMorePage]);

  const reset = () => {
    setFilters({ ...EMPTY });
    setSort("pertinence");
    setLoadMorePage(1);
    router.replace("?", { scroll: false });
  };

  const resultLabel = locale === "ar"
    ? `${filtered.length} ${tr(c.resultUnit)}`
    : `${filtered.length} ${filtered.length > 1 ? "parfums" : "parfum"}`;

  const panel = (
    <FilterPanel
      filters={filters}
      toggle={toggle}
      setFilters={setFilters}
      lockedHouse={lockedHouse}
      lockedDesigner={lockedDesigner}
      products={allProducts}
      facets={facets}
      locale={locale}
    />
  );

  return (
    <section className="pb-24">
      {title && (
        <>
          <header className="border-y border-gold/15 bg-forest-deep py-8 text-center sm:py-10">
            <div className="shell">
              <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-light text-ivory">{title}</h1>
              {intro && <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-cream/65 sm:text-base">{intro}</p>}
            </div>
          </header>
          <div className="shell mt-5 flex items-center gap-2 text-xs text-muted">
            <Link href={localePath(locale, "/")} className="transition-colors duration-300 hover:text-forest">{locale === "ar" ? "الرئيسية" : "Accueil"}</Link>
            <span aria-hidden className="text-gold">/</span>
            <span className="font-semibold text-forest-deep">{title}</span>
          </div>
        </>
      )}

      <div className="shell mt-8 grid gap-10 sm:mt-10 lg:grid-cols-[16rem_1fr] lg:gap-12">
        {/* Filtres — colonne */}
        <aside className="hidden lg:block">
          <div className="sticky top-32 max-h-[calc(100dvh-10rem)] overflow-y-auto pr-3 no-scrollbar">
            <div className="flex items-center justify-between pb-4">
              <p className="eyebrow">{tr(c.filterBy)}</p>
              {activeCount > 0 && (
                <button
                  onClick={reset}
                  className="text-2xs text-muted transition-colors hover:text-danger"
                >
                  {tr(c.resetFilters)} ({activeCount})
                </button>
              )}
            </div>
            {panel}
          </div>
        </aside>

        {/* Résultats */}
        <div className="min-w-0">
          {/* Barre d'outils */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-forest/12 pb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDrawer(true)}
                className="inline-flex h-11 items-center gap-2 border border-forest/20 bg-white/55 px-4 text-2xs font-semibold uppercase tracking-[0.12em] text-forest-deep transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-white lg:hidden"
              >
                <IconFilter width={15} height={15} />
                {tr(c.filterBy)}
                {activeCount > 0 && (
                  <span className="tnum grid size-4 place-items-center rounded-pill bg-forest text-[0.6rem] text-cream">
                    {activeCount}
                  </span>
                )}
              </button>
              <p className="tnum text-2xs text-muted">{resultLabel}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                <IconSearch
                  width={15}
                  height={15}
                  className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-faint"
                />
                <input
                  value={filters.q}
                  onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
                  placeholder={tr(c.searchPlaceholder)}
                  aria-label={tr(c.searchPlaceholder)}
                  className="h-10 w-44 border border-forest/15 bg-white/55 py-1.5 pl-8 pr-3 text-sm placeholder:text-faint focus:border-gold focus:bg-white focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 text-2xs text-muted">
                <span className="hidden sm:inline">{tr(c.sortBy)}</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="h-10 cursor-pointer border border-forest/15 bg-white/55 px-3 text-2xs uppercase tracking-[0.08em] text-forest-deep focus:border-gold focus:bg-white focus:outline-none"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </label>

              <div className="hidden items-center gap-0.5 md:flex">
                <button
                  onClick={() => setView("grid")}
                  aria-label={tr(c.gridView)}
                  aria-pressed={view === "grid"}
                  className={cx(
                    "grid size-8 place-items-center transition-colors",
                    view === "grid" ? "text-forest" : "text-faint hover:text-ink-soft",
                  )}
                >
                  <IconGrid />
                </button>
                <button
                  onClick={() => setView("list")}
                  aria-label={tr(c.listView)}
                  aria-pressed={view === "list"}
                  className={cx(
                    "grid size-8 place-items-center transition-colors",
                    view === "list" ? "text-forest" : "text-faint hover:text-ink-soft",
                  )}
                >
                  <IconList />
                </button>
              </div>
            </div>
          </div>

          {/* Jetons actifs */}
          <AnimatePresence>
            {activeCount > 0 && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex flex-wrap gap-2 overflow-hidden pt-4"
              >
                {chipList(filters, locale, facets).map((chip) => (
                  <li key={chip.key}>
                    <button
                      onClick={() =>
                        chip.bool
                          ? setFilters((f) => ({ ...f, [chip.group]: false }))
                          : toggle(chip.group as keyof Filters, chip.value)
                      }
                      className="inline-flex h-7 items-center gap-1.5 rounded-pill bg-forest-tint px-3 text-2xs text-forest transition-colors hover:bg-forest hover:text-cream"
                    >
                      {chip.label}
                      <IconClose width={11} height={11} />
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          {/* Grille */}
          {filtered.length === 0 ? (
            <EmptyState
              icon={<IconSearch width={36} height={36} strokeWidth={0.9} />}
              title={tr(c.noResult)}
              body={tr(c.noResultHint)}
              action={
                <Button variant="outline" onClick={reset}>
                  {tr(c.resetFilters)}
                </Button>
              }
            />
          ) : view === "grid" ? (
            <ProductGrid products={visible} className="mt-8" />
          ) : (
            <div className="mt-6">
              {visible.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} layout="list" />
              ))}
            </div>
          )}

          {showSeoPages && pageCount > 1 && (
            <nav aria-label={locale === "ar" ? "صفحات المتجر" : "Pages de la boutique"} className="mt-14 flex flex-wrap items-center justify-center gap-2">
              {currentPage > 1 && (
                <Link href={localePath(locale, `/boutique${currentPage === 2 ? "" : `?page=${currentPage - 1}`}`)} className="flex min-h-11 items-center border border-forest/15 px-4 text-sm text-forest hover:border-forest">
                  {locale === "ar" ? "السابق" : "Précédent"}
                </Link>
              )}
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                <Link
                  key={number}
                  href={localePath(locale, `/boutique${number === 1 ? "" : `?page=${number}`}`)}
                  aria-current={number === currentPage ? "page" : undefined}
                  className={cx(
                    "grid min-h-11 min-w-11 place-items-center border px-3 text-sm transition-colors",
                    number === currentPage ? "border-forest bg-forest text-white" : "border-forest/15 text-forest hover:border-forest",
                  )}
                >
                  {number}
                </Link>
              ))}
              {currentPage < pageCount && (
                <Link href={localePath(locale, `/boutique?page=${currentPage + 1}`)} className="flex min-h-11 items-center border border-forest/15 px-4 text-sm text-forest hover:border-forest">
                  {locale === "ar" ? "التالي" : "Suivant"}
                </Link>
              )}
            </nav>
          )}

          {hasMore && (
            <div className="mt-16 flex flex-col items-center gap-4">
              <p className="tnum text-2xs text-muted">
                {locale === "ar"
                  ? `${visible.length} من ${filtered.length} ${tr(c.resultUnit)}`
                  : `${visible.length} sur ${filtered.length}`}
              </p>
              <div className="h-px w-48 bg-forest/12">
                <div
                  className="h-px bg-gold transition-[width] duration-700 ease-[var(--ease-expo)]"
                  style={{ width: `${(visible.length / filtered.length) * 100}%` }}
                />
              </div>
              <Button variant="outline" size="lg" onClick={() => setLoadMorePage((p) => p + 1)}>
                {locale === "ar" ? "عرض المزيد" : "Voir plus de parfums"}
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Filtres — tiroir mobile */}
      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        title={tr(c.filters)}
        side="left"
        footer={
          <div className="flex gap-3">
            <Button variant="outline" block onClick={reset}>
              {tr(c.resetFilters)}
            </Button>
            <Button block onClick={() => setDrawer(false)}>
              {locale === "ar" ? `عرض ${filtered.length} عطر` : `Voir ${filtered.length} parfum${filtered.length > 1 ? "s" : ""}`}
            </Button>
          </div>
        }
      >
        <div className="px-6 py-6">{panel}</div>
      </Drawer>
    </section>
  );
}

/* --------------------------- Jetons actifs --------------------------- */

function chipList(f: Filters, locale: Locale, facets: ReturnType<typeof productFacets>) {
  const c = shopCopy;
  const out: { key: string; group: string; value: string; label: string; bool?: boolean }[] = [];
  f.genre.forEach((v) => out.push({ key: `g${v}`, group: "genre", value: v, label: (c.genders as Record<string, { fr: string; ar: string }>)[v]?.[locale] ?? genderLabel(v) }));
  f.maison.forEach((v) => out.push({ key: `m${v}`, group: "maison", value: v, label: facets.houses.find((h) => matchesSearchFields([h.slug, h.label], v))?.label ?? v }));
  f.famille.forEach((v) => out.push({ key: `f${v}`, group: "famille", value: v, label: facets.families.find((x) => matchesSearchFields([x.slug, x.label], v))?.label ?? v }));
  f.createur.forEach((v) => out.push({ key: `c${v}`, group: "createur", value: v, label: facets.designers.find((d) => matchesSearchFields([d.slug, d.label], v))?.label ?? v }));
  f.prix.forEach((v) => out.push({ key: `p${v}`, group: "prix", value: v, label: (c.priceBands as Record<string, { fr: string; ar: string }>)[v]?.[locale] ?? v }));
  f.saison.forEach((v) => out.push({ key: `s${v}`, group: "saison", value: v, label: (c.seasons as Record<string, { fr: string; ar: string }>)[v]?.[locale] ?? v }));
  f.concentration.forEach((v) => out.push({ key: `k${v}`, group: "concentration", value: v, label: (c.concentrations as Record<string, { fr: string; ar: string }>)[v]?.[locale] ?? v }));
  if (f.inspiration) out.push({ key: "inspiration", group: "inspiration", value: "1", label: locale === "ar" ? "عطور المصممين" : "Parfums Designer", bool: true });
  if (f.promo) out.push({ key: "promo", group: "promo", value: "1", label: locale === "ar" ? "عرض خاص" : "En promotion", bool: true });
  if (f.nouveau) out.push({ key: "nv", group: "nouveau", value: "1", label: locale === "ar" ? "الجديد" : "Nouveautés", bool: true });
  if (f.dispo) out.push({ key: "dispo", group: "dispo", value: "1", label: locale === "ar" ? "متوفر" : "En stock", bool: true });
  return out;
}

/* ---------------------------- Panneau filtres ---------------------------- */

function Group({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-forest/10 py-5">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-2xs font-medium uppercase tracking-[0.18em] text-forest-deep">{title}</span>
        <span className="relative grid size-4 place-items-center text-gold-dark">
          <span className="absolute h-px w-3 bg-current" />
          <span className={cx("absolute h-3 w-px bg-current transition-transform duration-500 ease-[var(--ease-expo)]", open && "scale-y-0")} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Check({ checked, onChange, label, count }: { checked: boolean; onChange: () => void; label: string; count?: number }) {
  return (
    <label className="group flex cursor-pointer items-center gap-2.5 py-1">
      <span className="relative grid size-4 shrink-0 place-items-center border border-forest/25 transition-colors group-hover:border-forest/55 has-[:checked]:border-forest has-[:checked]:bg-forest">
        <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
        <svg viewBox="0 0 24 24" className="size-2.5 scale-50 stroke-cream opacity-0 transition-all duration-300 peer-checked:scale-100 peer-checked:opacity-100" fill="none" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m4 12 5.5 5.5L20 6" />
        </svg>
      </span>
      <span className="flex-1 text-sm text-ink-soft transition-colors group-hover:text-forest">{label}</span>
      {count !== undefined && <span className="tnum text-2xs text-faint">{count}</span>}
    </label>
  );
}

function FilterPanel({
  filters, toggle, setFilters, lockedHouse, lockedDesigner, products, facets, locale,
}: {
  filters: Filters;
  toggle: (k: keyof Filters, v: string) => void;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  lockedHouse?: string;
  lockedDesigner?: string;
  products: Product[];
  facets: ReturnType<typeof productFacets>;
  locale: Locale;
}) {
  const c = shopCopy;
  const tr = (obj: { fr: string; ar: string }) => obj[locale];
  const countBy = (fn: (p: Product) => boolean) => products.filter(fn).length;

  return (
    <div>
      <Group title={locale === "ar" ? "التوفر" : "Disponibilité"}>
        <Check checked={filters.promo} onChange={() => setFilters((f) => ({ ...f, promo: !f.promo }))} label={tr(c.promoOnly)} count={countBy((p) => !!p.compareAt)} />
        <Check checked={filters.nouveau} onChange={() => setFilters((f) => ({ ...f, nouveau: !f.nouveau }))} label={locale === "ar" ? "الجديد" : "Nouveautés"} count={countBy((p) => p.isNew)} />
        <Check checked={filters.dispo} onChange={() => setFilters((f) => ({ ...f, dispo: !f.dispo }))} label={locale === "ar" ? "متوفر فقط" : "En stock uniquement"} count={countBy((p) => p.status !== "soon")} />
      </Group>

      <Group title={tr(c.genderLabel)}>
        {GENDERS.map((g) => (
          <Check key={g} checked={filters.genre.includes(g)} onChange={() => toggle("genre", g)} label={(c.genders as Record<string, { fr: string; ar: string }>)[g]?.[locale] ?? genderLabel(g)} count={countBy((p) => p.gender === g)} />
        ))}
      </Group>

      {PRICES_PUBLISHED && (
        <Group title={tr(c.priceLabel)}>
          {PRICE_BANDS.map((b) => (
            <Check key={b.id} checked={filters.prix.includes(b.id)} onChange={() => toggle("prix", b.id)} label={(c.priceBands as Record<string, { fr: string; ar: string }>)[b.id]?.[locale] ?? b.id} count={countBy((p) => inPriceBand(p, b))} />
          ))}
        </Group>
      )}

      {!lockedHouse && (
        <Group title={tr(c.houseLabel)}>
          {facets.houses.map((h) => {
            const n = countBy((p) => p.house === h.slug);
            if (!n) return null;
            return <Check key={h.slug} checked={filters.maison.includes(h.slug)} onChange={() => toggle("maison", h.slug)} label={h.label} count={n} />;
          })}
        </Group>
      )}

      {/* Un groupe n'apparaît que si le catalogue renseigne cette information. */}
      {facets.families.length > 0 && (
        <Group title={tr(c.familyLabel)} defaultOpen={false}>
          <div className="max-h-64 overflow-y-auto pr-2">
            {facets.families.map((f) => {
              const n = countBy((p) => hasFamilyTag(p, f.slug));
              if (!n) return null;
              return <Check key={f.slug} checked={filters.famille.includes(f.slug)} onChange={() => toggle("famille", f.slug)} label={f.label} count={n} />;
            })}
          </div>
        </Group>
      )}

      {CONCENTRATIONS.some((id) => products.some((p) => p.concentration === id)) && (
        <Group title={tr(c.concentrationLabel)} defaultOpen={false}>
          {CONCENTRATIONS.map((id) => {
            const n = countBy((p) => p.concentration === id);
            if (!n) return null;
            return <Check key={id} checked={filters.concentration.includes(id)} onChange={() => toggle("concentration", id)} label={(c.concentrations as Record<string, { fr: string; ar: string }>)[id]?.[locale] ?? id} count={n} />;
          })}
        </Group>
      )}

      {products.some((p) => p.seasons.length > 0) && (
        <Group title={tr(c.seasonLabel)} defaultOpen={false}>
          {SEASONS.map((s) => (
            <Check key={s} checked={filters.saison.includes(s)} onChange={() => toggle("saison", s)} label={(c.seasons as Record<string, { fr: string; ar: string }>)[s]?.[locale] ?? s} count={countBy((p) => p.seasons.includes(s))} />
          ))}
        </Group>
      )}

      {!lockedDesigner && (
        <Group title={tr(c.designerLabel)} defaultOpen={false}>
          <div className="max-h-72 overflow-y-auto pr-2">
            {facets.designers.map((d) => {
              const n = countBy((p) => p.inspiredSlug === d.slug);
              if (!n) return null;
              return <Check key={d.slug} checked={filters.createur.includes(d.slug)} onChange={() => toggle("createur", d.slug)} label={d.label} count={n} />;
            })}
          </div>
        </Group>
      )}
    </div>
  );
}
