import Link from "next/link";
import { AdminIcon } from "@/components/admin/AdminIcon";
import { EmptyState, money, PageHeader, Panel, shortDate, StatusBadge } from "@/components/admin/AdminUI";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const [products, orders, customers, lowStock, recent] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("customers").select("*", { count: "exact", head: true }),
    supabase.from("products").select("*", { count: "exact", head: true }).lte("stock", 5).eq("is_active", true),
    supabase.from("orders").select("id, order_number, status, total, created_at, customers(full_name)").order("created_at", { ascending: false }).limit(6),
  ]);
  const stats = [
    { label: "Produits", value: products.count ?? 0, icon: "products" as const, href: "/admin/produits" },
    { label: "Commandes", value: orders.count ?? 0, icon: "orders" as const, href: "/admin/commandes" },
    { label: "Clients", value: customers.count ?? 0, icon: "clients" as const, href: "/admin/clients" },
    { label: "Stocks faibles", value: lowStock.count ?? 0, icon: "dashboard" as const, href: "/admin/produits" },
  ];

  return <>
    <PageHeader eyebrow="Administration" title="Vue d’ensemble" description="Les informations essentielles de votre boutique, en un coup d’œil." />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map((stat) => <Link key={stat.label} href={stat.href} className="group rounded-md border border-stone bg-white p-5 shadow-whisper transition duration-200 hover:-translate-y-0.5 hover:shadow-soft"><div className="flex items-center justify-between"><span className="grid size-10 place-items-center rounded-sm bg-forest-tint text-forest"><AdminIcon name={stat.icon} className="size-5" /></span><AdminIcon name="arrow" className="size-4 text-faint transition-transform group-hover:translate-x-1" /></div><p className="mt-6 font-display text-4xl text-forest-deep">{stat.value}</p><p className="mt-1 text-xs font-medium text-muted">{stat.label}</p></Link>)}</div>
    <Panel className="mt-7 overflow-hidden">
      <div className="flex items-center justify-between border-b border-stone px-5 py-4 sm:px-6"><div><h2 className="font-display text-2xl text-forest-deep">Commandes récentes</h2><p className="mt-1 text-xs text-muted">Les dernières commandes reçues.</p></div><Link href="/admin/commandes" className="text-xs font-semibold text-forest">Tout voir</Link></div>
      {!recent.data?.length ? <EmptyState title="Aucune commande" description="Les nouvelles commandes apparaîtront ici." /> : <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-[#fafbf9] text-[10px] uppercase tracking-[0.13em] text-muted"><tr><th className="px-6 py-3 font-semibold">Commande</th><th className="px-6 py-3 font-semibold">Client</th><th className="px-6 py-3 font-semibold">Date</th><th className="px-6 py-3 font-semibold">Statut</th><th className="px-6 py-3 text-right font-semibold">Total</th></tr></thead><tbody className="divide-y divide-stone">{recent.data.map((order) => <tr key={order.id} className="transition hover:bg-sage-tint/50"><td className="px-6 py-4"><Link className="font-semibold text-forest" href={`/admin/commandes/${order.id}`}>{order.order_number}</Link></td><td className="px-6 py-4 text-ink-soft">{order.customers?.full_name ?? "Client supprimé"}</td><td className="px-6 py-4 text-muted">{shortDate(order.created_at)}</td><td className="px-6 py-4"><StatusBadge value={order.status} /></td><td className="px-6 py-4 text-right font-semibold">{money(order.total)}</td></tr>)}</tbody></table></div>}
    </Panel>
  </>;
}

