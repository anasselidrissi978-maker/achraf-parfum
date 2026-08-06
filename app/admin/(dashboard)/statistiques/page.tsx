import { money, PageHeader, Panel } from "@/components/admin/AdminUI";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

type Metric = { label: string; revenue: number; orders: number };

function Bars({ data }: { data: Metric[] }) {
  const max = Math.max(...data.map((item) => item.revenue), 1);
  return <div className="mt-7 flex h-64 items-end gap-3 sm:gap-5">{data.map((item) => <div key={item.label} className="group flex h-full min-w-0 flex-1 flex-col justify-end"><div className="relative mx-auto w-full max-w-14 rounded-t-sm bg-forest/90 transition-colors duration-300 group-hover:bg-gold-dark" style={{ height: `${Math.max(4, item.revenue / max * 100)}%` }}><span className="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-sm bg-forest-deep px-2 py-1 text-[9px] text-white group-hover:block">{money(item.revenue)}</span></div><p className="mt-3 truncate text-center text-[10px] font-semibold uppercase tracking-wider text-muted">{item.label}</p></div>)}</div>;
}

function Ranking({ title, rows }: { title: string; rows: { label: string; value: number; caption: string }[] }) {
  const max = Math.max(...rows.map((row) => row.value), 1);
  return <Panel className="p-5 sm:p-6"><h2 className="font-display text-2xl text-forest-deep">{title}</h2><div className="mt-6 space-y-5">{rows.length ? rows.map((row, index) => <div key={row.label}><div className="mb-2 flex items-end justify-between gap-4"><div className="min-w-0"><p className="truncate text-sm font-semibold"><span className="mr-2 font-display text-lg text-gold-dark">{index + 1}.</span>{row.label}</p><p className="text-[10px] text-muted">{row.caption}</p></div><span className="text-xs font-semibold text-forest">{money(row.value)}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-stone/60"><div className="h-full rounded-full bg-gradient-to-r from-forest to-sage" style={{ width: `${row.value / max * 100}%` }} /></div></div>) : <p className="py-12 text-center text-sm text-muted">Les ventes apparaîtront ici.</p>}</div></Panel>;
}

export default async function StatisticsPage() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const start = new Date(); start.setMonth(start.getMonth() - 5, 1); start.setHours(0, 0, 0, 0);
  const [{ data: orders }, { data: items }] = await Promise.all([
    supabase.from("orders").select("total, status, created_at").gte("created_at", start.toISOString()),
    supabase.from("order_items").select("product_name, quantity, total, products(brands(name)), orders!inner(status, created_at)").gte("orders.created_at", start.toISOString()).neq("orders.status", "cancelled").limit(1000),
  ]);
  const months = Array.from({ length: 6 }, (_, offset) => { const date = new Date(); date.setMonth(date.getMonth() - (5 - offset), 1); return { key: `${date.getFullYear()}-${date.getMonth()}`, label: new Intl.DateTimeFormat("fr", { month: "short" }).format(date), revenue: 0, orders: 0 }; });
  (orders ?? []).filter((order) => order.status !== "cancelled").forEach((order) => { const date = new Date(order.created_at); const month = months.find((item) => item.key === `${date.getFullYear()}-${date.getMonth()}`); if (month) { month.revenue += order.total; month.orders += 1; } });
  const products = Object.values((items ?? []).reduce<Record<string, { label: string; value: number; units: number }>>((acc, item) => { const current = acc[item.product_name] ?? { label: item.product_name, value: 0, units: 0 }; current.value += item.total; current.units += item.quantity; acc[item.product_name] = current; return acc; }, {})).sort((a, b) => b.value - a.value).slice(0, 5).map((item) => ({ label: item.label, value: item.value, caption: `${item.units} unité${item.units > 1 ? "s" : ""}` }));
  const brandMap: Record<string, number> = {};
  (items ?? []).forEach((item) => { const brand = item.products?.brands?.name ?? "Sans marque"; brandMap[brand] = (brandMap[brand] ?? 0) + item.total; });
  const brands = Object.entries(brandMap).sort(([, a], [, b]) => b - a).slice(0, 5).map(([label, value]) => ({ label, value, caption: "Chiffre d’affaires" }));
  const totalRevenue = months.reduce((sum, month) => sum + month.revenue, 0); const totalOrders = months.reduce((sum, month) => sum + month.orders, 0);
  return <><PageHeader eyebrow="Pilotage" title="Statistiques" description="Six mois de ventes pour comprendre la dynamique de la boutique." />
    <div className="mb-6 grid gap-4 sm:grid-cols-3"><div className="rounded-md border border-gold/15 bg-forest p-5 text-white"><p className="text-[10px] uppercase tracking-[0.18em] text-gold-light/70">CA sur 6 mois</p><p className="mt-3 font-display text-3xl text-gold-light">{money(totalRevenue)}</p></div><div className="rounded-md border border-gold/15 bg-cream/60 p-5"><p className="text-[10px] uppercase tracking-[0.18em] text-muted">Commandes</p><p className="mt-3 font-display text-3xl text-forest-deep">{totalOrders}</p></div><div className="rounded-md border border-gold/15 bg-cream/60 p-5"><p className="text-[10px] uppercase tracking-[0.18em] text-muted">Panier moyen</p><p className="mt-3 font-display text-3xl text-forest-deep">{money(totalOrders ? totalRevenue / totalOrders : 0)}</p></div></div>
    <Panel className="p-5 sm:p-7"><div className="flex items-end justify-between"><div><p className="eyebrow">Évolution</p><h2 className="mt-1 font-display text-3xl text-forest-deep">Chiffre d’affaires mensuel</h2></div><p className="hidden text-xs text-muted sm:block">{totalOrders} commandes</p></div><Bars data={months} /></Panel>
    <div className="mt-6 grid gap-6 xl:grid-cols-2"><Ranking title="Top produits" rows={products} /><Ranking title="Top marques" rows={brands} /></div>
  </>;
}
