import { PageHeader } from "@/components/admin/AdminUI";
import { ProductTable } from "@/components/admin/ProductTable";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function StocksPage() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data: products } = await supabase.from("products").select("*, brands(name), categories(name)").order("stock", { ascending: true });
  const all = products ?? [];
  const out = all.filter((product) => product.stock === 0).length;
  const low = all.filter((product) => product.stock > 0 && product.stock <= product.low_stock_threshold).length;
  const healthy = all.filter((product) => product.stock > product.low_stock_threshold).length;
  return <>
    <PageHeader eyebrow="Inventaire" title="Stocks" description="Repérez les ruptures et anticipez les réapprovisionnements." />
    <div className="mb-6 grid gap-4 sm:grid-cols-3"><div className="rounded-md border border-red-100 bg-red-50/60 p-5"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-red-700">Rupture</p><p className="mt-2 font-display text-4xl text-red-800">{out}</p><p className="text-xs text-red-700/70">produits sans stock</p></div><div className="rounded-md border border-amber-100 bg-amber-50/60 p-5"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-700">Alerte</p><p className="mt-2 font-display text-4xl text-amber-800">{low}</p><p className="text-xs text-amber-700/70">stocks sous le seuil</p></div><div className="rounded-md border border-emerald-100 bg-emerald-50/60 p-5"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">Sain</p><p className="mt-2 font-display text-4xl text-emerald-800">{healthy}</p><p className="text-xs text-emerald-700/70">stocks confortables</p></div></div>
    <ProductTable products={all} />
  </>;
}
