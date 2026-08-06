import Link from "next/link";
import { EmptyState, PageHeader, Panel, shortDate } from "@/components/admin/AdminUI";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function ClientsPage() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data: clients } = await supabase.from("customers").select("*, orders(count)").order("created_at", { ascending: false });
  return <><PageHeader eyebrow="Relations" title="Clients" description="Retrouvez les coordonnées et l’historique de chaque client." /><Panel className="overflow-hidden">{!clients?.length ? <EmptyState title="Aucun client" description="Les clients seront ajoutés au fil des commandes." /> : <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-[#fafbf9] text-[10px] uppercase tracking-[0.13em] text-muted"><tr><th className="px-5 py-3 font-semibold">Client</th><th className="px-5 py-3 font-semibold">Téléphone</th><th className="px-5 py-3 font-semibold">Ville</th><th className="px-5 py-3 font-semibold">Commandes</th><th className="px-5 py-3 font-semibold">Depuis</th></tr></thead><tbody className="divide-y divide-stone">{clients.map((client) => <tr key={client.id} className="hover:bg-sage-tint/40"><td className="px-5 py-4"><Link href={`/admin/clients/${client.id}`} className="font-semibold text-forest">{client.full_name}</Link><p className="text-xs text-muted">{client.email ?? "—"}</p></td><td className="px-5 py-4 text-ink-soft">{client.phone}</td><td className="px-5 py-4 text-ink-soft">{client.city ?? "—"}</td><td className="px-5 py-4 font-semibold">{client.orders?.[0]?.count ?? 0}</td><td className="px-5 py-4 text-muted">{shortDate(client.created_at)}</td></tr>)}</tbody></table></div>}</Panel></>;
}

