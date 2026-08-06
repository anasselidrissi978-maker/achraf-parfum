import Link from "next/link";
import { notFound } from "next/navigation";
import { money, PageHeader, Panel, shortDate, StatusBadge } from "@/components/admin/AdminUI";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  if (!isSupabaseConfigured) return null;
  const { id } = await params; const supabase = await createClient();
  const [{ data: client }, { data: orders }] = await Promise.all([supabase.from("customers").select("*").eq("id", id).single(), supabase.from("orders").select("*").eq("customer_id", id).order("created_at", { ascending: false })]);
  if (!client) notFound();
  return <><PageHeader eyebrow="Client" title={client.full_name} description={`${client.phone}${client.city ? ` · ${client.city}` : ""}`} /><div className="grid gap-6 xl:grid-cols-[340px_1fr]"><Panel className="h-fit p-5"><h2 className="font-display text-2xl">Coordonnées</h2><dl className="mt-5 space-y-4 text-sm"><div><dt className="text-xs text-muted">Téléphone</dt><dd className="mt-1 font-medium">{client.phone}</dd></div><div><dt className="text-xs text-muted">Email</dt><dd className="mt-1 font-medium">{client.email ?? "—"}</dd></div><div><dt className="text-xs text-muted">Adresse</dt><dd className="mt-1 font-medium">{client.address ?? "—"}<br/>{client.city}</dd></div></dl></Panel><Panel className="overflow-hidden"><div className="border-b border-stone px-5 py-4"><h2 className="font-display text-2xl">Historique des commandes</h2></div>{!orders?.length ? <p className="p-6 text-sm text-muted">Aucune commande pour ce client.</p> : <div className="divide-y divide-stone">{orders.map((order) => <Link href={`/admin/commandes/${order.id}`} key={order.id} className="flex flex-col justify-between gap-3 px-5 py-4 transition hover:bg-sage-tint/40 sm:flex-row sm:items-center"><div><p className="font-semibold text-forest">{order.order_number}</p><p className="text-xs text-muted">{shortDate(order.created_at)}</p></div><div className="flex items-center justify-between gap-5"><StatusBadge value={order.status}/><span className="font-semibold">{money(order.total)}</span></div></Link>)}</div>}</Panel></div></>;
}

