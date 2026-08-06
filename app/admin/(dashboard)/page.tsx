import Link from "next/link";
import { AdminIcon, type AdminIconName } from "@/components/admin/AdminIcon";
import { EmptyState, money, PageHeader, Panel, shortDate, StatusBadge } from "@/components/admin/AdminUI";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const now = new Date();
  const startOfDay = new Date(now); startOfDay.setHours(0, 0, 0, 0);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const [products, inStock, outOfStock, todayOrders, monthOrders, recent, salesLines] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("products").select("*", { count: "exact", head: true }).gt("stock", 0),
    supabase.from("products").select("*", { count: "exact", head: true }).eq("stock", 0),
    supabase.from("orders").select("*", { count: "exact", head: true }).gte("created_at", startOfDay.toISOString()),
    supabase.from("orders").select("total, status").gte("created_at", startOfMonth.toISOString()),
    supabase.from("orders").select("id, order_number, status, payment_status, total, created_at, customers(full_name)").order("created_at", { ascending: false }).limit(6),
    supabase.from("order_items").select("product_name, quantity, total, orders!inner(created_at, status)").gte("orders.created_at", startOfMonth.toISOString()).neq("orders.status", "cancelled").limit(500),
  ]);
  const monthRevenue = (monthOrders.data ?? []).filter((order) => order.status !== "cancelled").reduce((sum, order) => sum + order.total, 0);
  const bestSellers = Object.values((salesLines.data ?? []).reduce<Record<string, { name: string; quantity: number; total: number }>>((acc, line) => {
    const current = acc[line.product_name] ?? { name: line.product_name, quantity: 0, total: 0 };
    current.quantity += line.quantity; current.total += line.total; acc[line.product_name] = current; return acc;
  }, {})).sort((a, b) => b.quantity - a.quantity).slice(0, 5);
  const stats: { label: string; value: string | number; icon: AdminIconName; href: string; detail: string }[] = [
    { label: "Total produits", value: products.count ?? 0, icon: "products", href: "/admin/produits", detail: "références catalogue" },
    { label: "Produits en stock", value: inStock.count ?? 0, icon: "check", href: "/admin/stocks", detail: "disponibles à la vente" },
    { label: "Produits en rupture", value: outOfStock.count ?? 0, icon: "stocks", href: "/admin/stocks", detail: "à réapprovisionner" },
    { label: "Commandes aujourd’hui", value: todayOrders.count ?? 0, icon: "orders", href: "/admin/commandes", detail: "depuis minuit" },
    { label: "Commandes du mois", value: monthOrders.data?.length ?? 0, icon: "calendar", href: "/admin/commandes", detail: "hors période précédente" },
    { label: "CA du mois", value: money(monthRevenue), icon: "stats", href: "/admin/statistiques", detail: "commandes non annulées" },
  ];

  return <>
    <PageHeader eyebrow="Maison Achraf Parfum" title="Bonjour Achraf" description="Votre boutique en un regard — ventes, stock et commandes prioritaires." />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">{stats.map((stat) => <Link key={stat.label} href={stat.href} className="group relative overflow-hidden rounded-md border border-gold/15 bg-cream/55 p-5 shadow-whisper transition duration-300 hover:-translate-y-0.5 hover:border-gold/35 hover:shadow-soft"><span className="absolute -right-7 -top-7 size-20 rounded-full border border-gold/10 transition-transform duration-500 group-hover:scale-125" /><div className="flex items-center justify-between"><span className="grid size-9 place-items-center rounded-sm bg-forest text-gold-light"><AdminIcon name={stat.icon} className="size-[18px]" /></span><AdminIcon name="arrow" className="size-4 text-gold-dark transition-transform group-hover:translate-x-1" /></div><p className="mt-6 whitespace-nowrap font-display text-[2rem] leading-none text-forest-deep">{stat.value}</p><p className="mt-2 text-[11px] font-semibold text-ink-soft">{stat.label}</p><p className="mt-0.5 text-[10px] text-muted">{stat.detail}</p></Link>)}</div>

    <div className="mt-7 grid gap-7 2xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.7fr)]">
      <Panel className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-gold/15 bg-cream/30 px-5 py-4 sm:px-6"><div><p className="eyebrow">Activité</p><h2 className="mt-1 font-display text-2xl text-forest-deep">Dernières commandes</h2></div><Link href="/admin/commandes" className="text-xs font-semibold text-forest">Tout voir →</Link></div>
        {!recent.data?.length ? <EmptyState title="Aucune commande" description="Les nouvelles commandes apparaîtront ici." /> : <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-white text-[10px] uppercase tracking-[0.13em] text-muted"><tr><th className="px-6 py-3 font-semibold">Commande</th><th className="px-6 py-3 font-semibold">Client</th><th className="px-6 py-3 font-semibold">Date</th><th className="px-6 py-3 font-semibold">Paiement</th><th className="px-6 py-3 font-semibold">Statut</th><th className="px-6 py-3 text-right font-semibold">Total</th></tr></thead><tbody className="divide-y divide-stone">{recent.data.map((order) => <tr key={order.id} className="transition hover:bg-sage-tint/50"><td className="px-6 py-4"><Link className="font-semibold text-forest" href={`/admin/commandes/${order.id}`}>{order.order_number}</Link></td><td className="px-6 py-4 text-ink-soft">{order.customers?.full_name ?? "Client supprimé"}</td><td className="px-6 py-4 text-muted">{shortDate(order.created_at)}</td><td className="px-6 py-4"><StatusBadge value={order.payment_status} /></td><td className="px-6 py-4"><StatusBadge value={order.status} /></td><td className="px-6 py-4 text-right font-semibold">{money(order.total)}</td></tr>)}</tbody></table></div>}
      </Panel>
      <Panel className="overflow-hidden"><div className="border-b border-gold/15 bg-forest px-6 py-5"><p className="text-[9px] uppercase tracking-[0.24em] text-gold-light/70">Ce mois-ci</p><h2 className="mt-1 font-display text-2xl text-ivory">Produits les plus vendus</h2></div>{bestSellers.length ? <ol className="divide-y divide-stone">{bestSellers.map((product, index) => <li key={product.name} className="flex items-center gap-4 px-5 py-4"><span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold/25 font-display text-lg text-gold-dark">{index + 1}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-ink">{product.name}</p><p className="text-[11px] text-muted">{product.quantity} unité{product.quantity > 1 ? "s" : ""} vendue{product.quantity > 1 ? "s" : ""}</p></div><span className="text-xs font-semibold text-forest">{money(product.total)}</span></li>)}</ol> : <EmptyState title="Pas encore de ventes" description="Le classement se construira avec les commandes du mois." />}</Panel>
    </div>
  </>;
}
