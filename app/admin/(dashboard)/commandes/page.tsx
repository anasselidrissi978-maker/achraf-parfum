import Link from "next/link";
import { EmptyState, money, PageHeader, Panel, shortDate, StatusBadge } from "@/components/admin/AdminUI";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function OrdersPage() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data: orders } = await supabase.from("orders").select("*, customers(full_name, phone)").order("created_at", { ascending: false });
  return <><PageHeader eyebrow="Ventes" title="Commandes" description="Suivez chaque commande, de la réception à la livraison." /><Panel className="overflow-hidden">{!orders?.length ? <EmptyState title="Aucune commande" description="Les commandes reçues apparaîtront ici." /> : <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-[#fafbf9] text-[10px] uppercase tracking-[0.13em] text-muted"><tr><th className="px-5 py-3 font-semibold">N° commande</th><th className="px-5 py-3 font-semibold">Client</th><th className="px-5 py-3 font-semibold">Date</th><th className="px-5 py-3 font-semibold">Statut</th><th className="px-5 py-3 text-right font-semibold">Total</th></tr></thead><tbody className="divide-y divide-stone">{orders.map((order) => <tr key={order.id} className="hover:bg-sage-tint/40"><td className="px-5 py-4"><Link className="font-semibold text-forest hover:text-gold-dark" href={`/admin/commandes/${order.id}`}>{order.order_number}</Link></td><td className="px-5 py-4"><p className="font-medium">{order.customers?.full_name ?? "Client supprimé"}</p><p className="text-xs text-muted">{order.customers?.phone}</p></td><td className="px-5 py-4 text-muted">{shortDate(order.created_at)}</td><td className="px-5 py-4"><StatusBadge value={order.status} /></td><td className="px-5 py-4 text-right font-semibold">{money(order.total)}</td></tr>)}</tbody></table></div>}</Panel></>;
}

