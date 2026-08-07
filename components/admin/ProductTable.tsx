"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { deleteProduct, duplicateProduct } from "@/app/admin/actions";
import type { Database } from "@/lib/supabase/database.types";
import { AdminIcon } from "./AdminIcon";
import { EmptyState, money, Panel, StatusBadge } from "./AdminUI";

type Row = Database["public"]["Tables"]["products"]["Row"] & { brands: { name: string } | null; categories: { name: string } | null };
const PAGE_SIZE = 10;

export function ProductTable({ products, initialQuery = "" }: { products: Row[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [stock, setStock] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("fr");
    return products.filter((product) => {
      const matchesQuery = !needle || [product.name, product.sku, product.brands?.name, product.categories?.name].some((value) => value?.toLocaleLowerCase("fr").includes(needle));
      const matchesStock = stock === "all" || (stock === "out" ? product.stock === 0 : stock === "low" ? product.stock > 0 && product.stock <= product.low_stock_threshold : product.stock > product.low_stock_threshold);
      return matchesQuery && matchesStock;
    }).sort((a, b) => sort === "name" ? a.name.localeCompare(b.name, "fr") : sort === "stock" ? a.stock - b.stock : sort === "price" ? b.price - a.price : Date.parse(b.created_at) - Date.parse(a.created_at));
  }, [products, query, stock, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((Math.min(page, pages) - 1) * PAGE_SIZE, Math.min(page, pages) * PAGE_SIZE);
  const update = (setter: (value: string) => void, value: string) => { setter(value); setPage(1); };

  const router = useRouter();

  return <Panel className="overflow-hidden">
    <div className="flex flex-col gap-3 border-b border-gold/15 bg-cream/35 p-4 lg:flex-row lg:items-center">
      <div className="relative min-w-0 flex-1"><AdminIcon name="search" className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-sage" /><input value={query} onChange={(event) => update(setQuery, event.target.value)} placeholder="Rechercher par nom, SKU, marque…" className="h-11 w-full rounded-sm border border-stone bg-white pl-10 pr-4 text-sm outline-none focus:border-gold" /></div>
      <select aria-label="Filtrer le stock" value={stock} onChange={(event) => update(setStock, event.target.value)} className="h-11 rounded-sm border border-stone bg-white px-3 text-xs text-ink-soft outline-none focus:border-gold"><option value="all">Tous les stocks</option><option value="in">En stock</option><option value="low">Stock faible</option><option value="out">Rupture</option></select>
      <select aria-label="Trier les produits" value={sort} onChange={(event) => update(setSort, event.target.value)} className="h-11 rounded-sm border border-stone bg-white px-3 text-xs text-ink-soft outline-none focus:border-gold"><option value="newest">Plus récents</option><option value="name">Nom A–Z</option><option value="stock">Stock croissant</option><option value="price">Prix décroissant</option></select>
    </div>

    {!visible.length ? <EmptyState title="Aucun produit trouvé" description="Modifiez les filtres ou créez un nouveau parfum." /> : <div className="overflow-x-auto"><table className="w-full min-w-[1120px] text-left text-sm"><thead className="bg-white text-[10px] uppercase tracking-[0.13em] text-muted"><tr><th className="px-5 py-3 font-semibold">Produit</th><th className="px-5 py-3 font-semibold">Marque</th><th className="px-5 py-3 font-semibold">Prix</th><th className="px-5 py-3 font-semibold">Stock</th><th className="px-5 py-3 font-semibold">Disponible</th><th className="px-5 py-3 font-semibold">Mis en avant</th><th className="px-5 py-3 text-right font-semibold">Actions</th></tr></thead>
      <tbody className="divide-y divide-stone">{visible.map((product) => {
        const availability = product.stock === 0 ? "out_of_stock" : product.stock <= product.low_stock_threshold ? "low_stock" : product.availability;
        return <tr
          key={product.id}
          className="group cursor-pointer transition hover:bg-sage-tint/40"
          onClick={() => router.push(`/admin/produits/${product.id}`)}
        >
          <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="size-14 shrink-0 rounded-sm border border-stone bg-cream bg-contain bg-center bg-no-repeat" style={product.image_url ? { backgroundImage: `url(\"${product.image_url.replaceAll('"', '')}\")` } : undefined} /><div><p className="font-semibold text-ink">{product.name}</p><p className="mt-0.5 text-[11px] text-muted">{product.categories?.name ?? "Sans catégorie"}{product.sku ? ` · ${product.sku}` : ""}</p></div></div></td>
          <td className="px-5 py-4 text-ink-soft">{product.brands?.name ?? "—"}</td>
          <td className="px-5 py-4 font-semibold">{money(product.price)}</td>
          <td className="px-5 py-4"><span className={product.stock <= product.low_stock_threshold ? "font-semibold text-amber-700" : "text-ink-soft"}>{product.stock}</span><span className="ml-1 text-[10px] text-faint">unités</span></td>
          <td className="px-5 py-4"><StatusBadge value={product.is_active ? availability : "draft"} /></td>
          <td className="px-5 py-4"><span className={`grid size-7 place-items-center rounded-full ${product.is_featured ? "bg-gold-pale text-gold-dark" : "bg-stone/40 text-faint"}`}><AdminIcon name={product.is_featured ? "check" : "close"} className="size-3.5" /></span></td>
          <td className="px-5 py-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-end gap-2">
              <Link href={`/admin/produits/${product.id}`} className="grid size-9 place-items-center rounded-sm border border-stone bg-white text-muted transition hover:border-sage hover:text-forest" aria-label={`Modifier ${product.name}`}><AdminIcon name="edit" className="size-4" /></Link>
              <form action={duplicateProduct}><input type="hidden" name="id" value={product.id}/><button className="grid size-9 place-items-center rounded-sm border border-stone bg-white text-muted transition hover:border-gold hover:text-gold-dark" title="Dupliquer" aria-label={`Dupliquer ${product.name}`}><AdminIcon name="duplicate" className="size-4" /></button></form>
              <form action={deleteProduct} onSubmit={(e) => { if (!window.confirm(`Supprimer définitivement « ${product.name} » ?`)) e.preventDefault(); }}><input type="hidden" name="id" value={product.id}/><button className="grid size-9 place-items-center rounded-sm border border-stone bg-white text-muted transition hover:border-red-200 hover:text-red-700" aria-label={`Supprimer ${product.name}`}><AdminIcon name="trash" className="size-4" /></button></form>
            </div>
          </td>
        </tr>;
      })}</tbody></table></div>}
    <div className="flex flex-col gap-3 border-t border-stone bg-cream/25 px-5 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between"><p>{filtered.length} produit{filtered.length > 1 ? "s" : ""} · page {Math.min(page, pages)} sur {pages}</p><div className="flex gap-2"><button disabled={page <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="min-h-9 rounded-sm border border-stone bg-white px-4 disabled:opacity-40">Précédent</button><button disabled={page >= pages} onClick={() => setPage((value) => Math.min(pages, value + 1))} className="min-h-9 rounded-sm border border-stone bg-white px-4 disabled:opacity-40">Suivant</button></div></div>
  </Panel>;
}
