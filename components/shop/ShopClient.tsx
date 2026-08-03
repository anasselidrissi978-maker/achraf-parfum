"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { designers, families, houses } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { cx, fold, formatPrice, genderLabel } from "@/lib/utils";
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

const EASE = [0.16, 1, 0.3, 1] as const;
const PER_PAGE = 16;

const SORTS = [
  { id: "pertinence", label: "Pertinence" },
  { id: "populaire", label: "Les plus populaires" },
  { id: "nouveau", label: "Nouveautés d'abord" },
  { id: "prix-asc", label: "Prix croissant" },
  { id: "prix-desc", label: "Prix décroissant" },
  { id: "note", label: "Mieux notés" },
] as const;

const PRICE_BANDS = [
  { id: "0-300", label: "Moins de 300 MAD", min: 0, max: 299 },
  { id: "300-400", label: "300 – 400 MAD", min: 300, max: 400 },
  { id: "400-500", label: "400 – 500 MAD", min: 400, max: 500 },
  { id: "500+", label: "Plus de 500 MAD", min: 500, max: Infinity },
];

const GENDERS = ["homme", "femme", "mixte"];
const SEASONS = ["Printemps", "Été", "Automne", "Hiver"];
const CONCENTRATIONS = [
  { id: "extrait", label: "Extrait de Parfum" },
  { id: "edp", label: "Eau de Parfum" },
  { id: "edt", label: "Eau de Toilette" },
];

type Filters = {
  q: string;
  genre: string[];
  maison: string[];
  famille: string[];
  createur: string[];
  prix: string[];
  saison: string[];
  concentration: string[];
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
}: {
  allProducts: Product[];
  title?: string;
  intro?: string;
  lockedHouse?: string;
  lockedDesigner?: string;
}) {
  const sp = useSearchParams();
  const router = useRouter();

  const [filters, setFilters] = useState<Filters>(() => readParams(new URLSearchParams(sp.toString())));
  const [sort, setSort] = useState<string>(sp.get("tri") ?? "pertinence");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [drawer, setDrawer] = useState(false);

  const deferredQ = useDeferredValue(filters.q);

  useEffect(() => {
    setFilters(readParams(new URLSearchParams(sp.toString())));
    setSort(sp.get("tri") ?? "pertinence");
    setPage(1);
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

  useEffect(() => setPage(1), [filters, sort]);

  /* ------------------------------ Filtrage ------------------------------ */

  const filtered = useMemo(() => {
    const needle = fold(deferredQ.trim());
    let out = allProducts.filter((p) => {
      if (filters.genre.length && !filters.genre.includes(p.gender)) return false;
      if (filters.maison.length && !filters.maison.includes(p.house)) return false;
      if (filters.famille.length && !filters.famille.includes(p.family)) return false;
      if (filters.createur.length && !filters.createur.includes(p.inspiredSlug ?? "")) return false;
      if (filters.concentration.length && !filters.concentration.includes(p.concentration))
        return false;
      if (filters.saison.length && !filters.saison.some((s) => p.seasons.includes(s)))
        return false;
      if (filters.prix.length) {
        const ok = filters.prix.some((id) => {
          const b = PRICE_BANDS.find((x) => x.id === id)!;
          return p.price >= b.min && p.price <= b.max;
        });
        if (!ok) return false;
      }
      if (filters.promo && !p.compareAt) return false;
      if (filters.nouveau && !p.isNew) return false;
      if (filters.dispo && p.status === "soon") return false;
      if (needle) {
        const hay = fold(
          [p.name, p.house, p.familyLabel, p.inspiredBy ?? "", p.inspiredHouse ?? "",
            ...p.notes.top, ...p.notes.heart, ...p.notes.base].join(" "),
        );
        if (!needle.split(/\s+/).every((t) => hay.includes(t))) return false;
      }
      return true;
    });

    out = [...out].sort((a, b) => {
      switch (sort) {
        case "populaire":
          return b.reviewCount * b.rating - a.reviewCount * a.rating;
        case "nouveau":
          return Number(b.isNew) - Number(a.isNew) || b.rating - a.rating;
        case "prix-asc":
          return a.price - b.price;
        case "prix-desc":
          return b.price - a.price;
        case "note":
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
        default:
          return (
            Number(b.isBestSeller) - Number(a.isBestSeller) ||
            Number(a.status === "soon") - Number(b.status === "soon") ||
            b.rating - a.rating
          );
      }
    });

    return out;
  }, [allProducts, filters, deferredQ, sort]);

  const visible = filtered.slice(0, page * PER_PAGE);
  const hasMore = visible.length < filtered.length;

  const activeCount =
    filters.genre.length +
    filters.maison.length +
    filters.famille.length +
    filters.createur.length +
    filters.prix.length +
    filters.saison.length +
    filters.concentration.length +
    (filters.promo ? 1 : 0) +
    (filters.nouveau ? 1 : 0) +
    (filters.dispo ? 1 : 0);

  const reset = () => {
    setFilters({ ...EMPTY, q: filters.q });
    router.replace("?", { scroll: false });
  };

  /* ------------------------------- Rendu ------------------------------- */

  const panel = (
    <FilterPanel
      filters={filters}
      toggle={toggle}
      setFilters={setFilters}
      lockedHouse={lockedHouse}
      lockedDesigner={lockedDesigner}
      products={allProducts}
    />
  );

  return (
    <div className="shell pb-24 pt-10 lg:pt-14">
      {title && (
        <header className="max-w-3xl">
          <h1 className="text-d2">{title}</h1>
          {intro && <p className="mt-5 text-base leading-relaxed text-muted">{intro}</p>}
        </header>
      )}

      <div className="mt-10 grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-14">
        {/* Filtres — colonne */}
        <aside className="hidden lg:block">
          <div className="sticky top-32 max-h-[calc(100dvh-10rem)] overflow-y-auto pr-3 no-scrollbar">
            <div className="flex items-center justify-between pb-4">
              <p className="eyebrow">Affiner</p>
              {activeCount > 0 && (
                <button
                  onClick={reset}
                  className="text-2xs text-muted transition-colors hover:text-danger"
                >
                  Réinitialiser ({activeCount})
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
                className="inline-flex h-10 items-center gap-2 border border-forest/20 px-4 text-2xs uppercase tracking-[0.14em] text-forest-deep lg:hidden"
              >
                <IconFilter width={15} height={15} />
                Filtrer
                {activeCount > 0 && (
                  <span className="tnum grid size-4 place-items-center rounded-pill bg-forest text-[0.6rem] text-cream">
                    {activeCount}
                  </span>
                )}
              </button>
              <p className="tnum text-2xs text-muted">
                {filtered.length} parfum{filtered.length > 1 ? "s" : ""}
              </p>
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
                  placeholder="Rechercher…"
                  aria-label="Rechercher dans les résultats"
                  className="w-40 border-b border-forest/15 bg-transparent py-1.5 pl-6 text-sm placeholder:text-faint focus:border-gold focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 text-2xs text-muted">
                <span className="hidden sm:inline">Trier</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="cursor-pointer border-b border-forest/15 bg-transparent py-1.5 pr-1 text-2xs uppercase tracking-[0.1em] text-forest-deep focus:border-gold focus:outline-none"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>

              <div className="hidden items-center gap-0.5 md:flex">
                <button
                  onClick={() => setView("grid")}
                  aria-label="Vue grille"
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
                  aria-label="Vue liste"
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
                {chipList(filters).map((c) => (
                  <li key={c.key}>
                    <button
                      onClick={() =>
                        c.bool
                          ? setFilters((f) => ({ ...f, [c.group]: false }))
                          : toggle(c.group as keyof Filters, c.value)
                      }
                      className="inline-flex h-7 items-center gap-1.5 rounded-pill bg-forest-tint px-3 text-2xs text-forest transition-colors hover:bg-forest hover:text-cream"
                    >
                      {c.label}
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
              title="Aucun parfum ne correspond"
              body="Élargissez vos critères, ou laissez-nous vous guider avec le quiz olfactif."
              action={
                <Button variant="outline" onClick={reset}>
                  Réinitialiser les filtres
                </Button>
              }
            />
          ) : view === "grid" ? (
            <ProductGrid products={visible} className="mt-10" />
          ) : (
            <div className="mt-6">
              {visible.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} layout="list" />
              ))}
            </div>
          )}

          {hasMore && (
            <div className="mt-16 flex flex-col items-center gap-4">
              <p className="tnum text-2xs text-muted">
                {visible.length} sur {filtered.length}
              </p>
              <div className="h-px w-48 bg-forest/12">
                <div
                  className="h-px bg-gold transition-[width] duration-700 ease-[var(--ease-expo)]"
                  style={{ width: `${(visible.length / filtered.length) * 100}%` }}
                />
              </div>
              <Button variant="outline" size="lg" onClick={() => setPage((p) => p + 1)}>
                Voir plus de parfums
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Filtres — tiroir mobile */}
      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        title="Filtrer"
        side="left"
        footer={
          <div className="flex gap-3">
            <Button variant="outline" block onClick={reset}>
              Réinitialiser
            </Button>
            <Button block onClick={() => setDrawer(false)}>
              Voir {filtered.length} parfums
            </Button>
          </div>
        }
      >
        <div className="px-6 py-6">{panel}</div>
      </Drawer>
    </div>
  );
}

/* --------------------------- Jetons actifs --------------------------- */

function chipList(f: Filters) {
  const out: { key: string; group: string; value: string; label: string; bool?: boolean }[] = [];
  f.genre.forEach((v) => out.push({ key: `g${v}`, group: "genre", value: v, label: genderLabel(v) }));
  f.maison.forEach((v) =>
    out.push({
      key: `m${v}`,
      group: "maison",
      value: v,
      label: houses.find((h) => h.slug === v)?.name ?? v,
    }),
  );
  f.famille.forEach((v) =>
    out.push({
      key: `f${v}`,
      group: "famille",
      value: v,
      label: families.find((x) => x.slug === v)?.label ?? v,
    }),
  );
  f.createur.forEach((v) =>
    out.push({
      key: `c${v}`,
      group: "createur",
      value: v,
      label: designers.find((d) => d.slug === v)?.name ?? v,
    }),
  );
  f.prix.forEach((v) =>
    out.push({
      key: `p${v}`,
      group: "prix",
      value: v,
      label: PRICE_BANDS.find((b) => b.id === v)?.label ?? v,
    }),
  );
  f.saison.forEach((v) => out.push({ key: `s${v}`, group: "saison", value: v, label: v }));
  f.concentration.forEach((v) =>
    out.push({
      key: `k${v}`,
      group: "concentration",
      value: v,
      label: CONCENTRATIONS.find((c) => c.id === v)?.label ?? v,
    }),
  );
  if (f.promo) out.push({ key: "promo", group: "promo", value: "1", label: "En promotion", bool: true });
  if (f.nouveau) out.push({ key: "nv", group: "nouveau", value: "1", label: "Nouveautés", bool: true });
  if (f.dispo) out.push({ key: "dispo", group: "dispo", value: "1", label: "En stock", bool: true });
  return out;
}

/* ---------------------------- Panneau filtres ---------------------------- */

function Group({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-forest/10 py-5">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-2xs font-medium uppercase tracking-[0.18em] text-forest-deep">
          {title}
        </span>
        <span className="relative grid size-4 place-items-center text-gold-dark">
          <span className="absolute h-px w-3 bg-current" />
          <span
            className={cx(
              "absolute h-3 w-px bg-current transition-transform duration-500 ease-[var(--ease-expo)]",
              open && "scale-y-0",
            )}
          />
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

function Check({
  checked,
  onChange,
  label,
  count,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
}) {
  return (
    <label className="group flex cursor-pointer items-center gap-2.5 py-1">
      <span className="relative grid size-4 shrink-0 place-items-center border border-forest/25 transition-colors group-hover:border-forest/55 has-[:checked]:border-forest has-[:checked]:bg-forest">
        <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
        <svg
          viewBox="0 0 24 24"
          className="size-2.5 scale-50 stroke-cream opacity-0 transition-all duration-300 peer-checked:scale-100 peer-checked:opacity-100"
          fill="none"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m4 12 5.5 5.5L20 6" />
        </svg>
      </span>
      <span className="flex-1 text-sm text-ink-soft transition-colors group-hover:text-forest">
        {label}
      </span>
      {count !== undefined && <span className="tnum text-2xs text-faint">{count}</span>}
    </label>
  );
}

function FilterPanel({
  filters,
  toggle,
  setFilters,
  lockedHouse,
  lockedDesigner,
  products,
}: {
  filters: Filters;
  toggle: (k: keyof Filters, v: string) => void;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  lockedHouse?: string;
  lockedDesigner?: string;
  products: Product[];
}) {
  const countBy = (fn: (p: Product) => boolean) => products.filter(fn).length;

  return (
    <div>
      <Group title="Disponibilité">
        <Check
          checked={filters.promo}
          onChange={() => setFilters((f) => ({ ...f, promo: !f.promo }))}
          label="En promotion"
          count={countBy((p) => !!p.compareAt)}
        />
        <Check
          checked={filters.nouveau}
          onChange={() => setFilters((f) => ({ ...f, nouveau: !f.nouveau }))}
          label="Nouveautés"
          count={countBy((p) => p.isNew)}
        />
        <Check
          checked={filters.dispo}
          onChange={() => setFilters((f) => ({ ...f, dispo: !f.dispo }))}
          label="En stock uniquement"
          count={countBy((p) => p.status !== "soon")}
        />
      </Group>

      <Group title="Genre">
        {GENDERS.map((g) => (
          <Check
            key={g}
            checked={filters.genre.includes(g)}
            onChange={() => toggle("genre", g)}
            label={genderLabel(g)}
            count={countBy((p) => p.gender === g)}
          />
        ))}
      </Group>

      <Group title="Prix">
        {PRICE_BANDS.map((b) => (
          <Check
            key={b.id}
            checked={filters.prix.includes(b.id)}
            onChange={() => toggle("prix", b.id)}
            label={b.label}
            count={countBy((p) => p.price >= b.min && p.price <= b.max)}
          />
        ))}
      </Group>

      {!lockedHouse && (
        <Group title="Maison">
          {houses.map((h) => {
            const n = countBy((p) => p.house === h.slug);
            if (!n) return null;
            return (
              <Check
                key={h.slug}
                checked={filters.maison.includes(h.slug)}
                onChange={() => toggle("maison", h.slug)}
                label={h.name}
                count={n}
              />
            );
          })}
        </Group>
      )}

      <Group title="Famille olfactive" defaultOpen={false}>
        <div className="max-h-64 overflow-y-auto pr-2">
          {families.map((f) => {
            const n = countBy((p) => p.family === f.slug);
            if (!n) return null;
            return (
              <Check
                key={f.slug}
                checked={filters.famille.includes(f.slug)}
                onChange={() => toggle("famille", f.slug)}
                label={f.label}
                count={n}
              />
            );
          })}
        </div>
      </Group>

      <Group title="Concentration" defaultOpen={false}>
        {CONCENTRATIONS.map((c) => {
          const n = countBy((p) => p.concentration === c.id);
          if (!n) return null;
          return (
            <Check
              key={c.id}
              checked={filters.concentration.includes(c.id)}
              onChange={() => toggle("concentration", c.id)}
              label={c.label}
              count={n}
            />
          );
        })}
      </Group>

      <Group title="Saison" defaultOpen={false}>
        {SEASONS.map((s) => (
          <Check
            key={s}
            checked={filters.saison.includes(s)}
            onChange={() => toggle("saison", s)}
            label={s}
            count={countBy((p) => p.seasons.includes(s))}
          />
        ))}
      </Group>

      {!lockedDesigner && (
        <Group title="Dans l'esprit de" defaultOpen={false}>
          <div className="max-h-72 overflow-y-auto pr-2">
            {designers.map((d) => {
              const n = countBy((p) => p.inspiredSlug === d.slug);
              if (!n) return null;
              return (
                <Check
                  key={d.slug}
                  checked={filters.createur.includes(d.slug)}
                  onChange={() => toggle("createur", d.slug)}
                  label={d.name}
                  count={n}
                />
              );
            })}
          </div>
        </Group>
      )}
    </div>
  );
}
