"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Database } from "@/lib/supabase/database.types";
import { AdminIcon } from "./AdminIcon";
import { EmptyState, money, Panel, shortDate } from "./AdminUI";

type Client = Database["public"]["Tables"]["customers"]["Row"] & { orders: { total: number; created_at: string }[] };
const PAGE_SIZE = 10;

export function ClientsTable({ clients }: { clients: Client[] }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("fr");
    return clients.filter((client) => !needle || [client.full_name, client.phone, client.email, client.city].some((value) => value?.toLocaleLowerCase("fr").includes(needle)));
  }, [clients, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return <Panel className="overflow-hidden">
    <div className="border-b border-gold/15 bg-cream/35 p-4"><div className="relative max-w-xl"><AdminIcon name="search" className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-sage" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Rechercher un client, un téléphone, une ville…" className="h-11 w-full rounded-sm border border-stone bg-white pl-10 pr-4 text-sm outline-none focus:border-gold" /></div></div>
    {!visible.length ? <EmptyState title="Aucun client trouvé" description="Les nouveaux clients apparaîtront avec leurs commandes." /> : <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left text-sm"><thead className="bg-white text-[10px] uppercase tracking-[0.13em] text-muted"><tr><th className="px-5 py-3 font-semibold">Nom</th><th className="px-5 py-3 font-semibold">Téléphone</th><th className="px-5 py-3 font-semibold">Commandes</th><th className="px-5 py-3 font-semibold">Montant total</th><th className="px-5 py-3 font-semibold">Dernière commande</th><th className="px-5 py-3 text-right font-semibold">Profil</th></tr></thead><tbody className="divide-y divide-stone">{visible.map((client) => {
      const latest = [...client.orders].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0];
      const total = client.orders.reduce((sum, order) => sum + order.total, 0);
      return <tr key={client.id} className="transition hover:bg-sage-tint/40"><td className="px-5 py-4"><p className="font-semibold text-ink">{client.full_name}</p><p className="text-[11px] text-muted">{client.city ?? client.email ?? "—"}</p></td><td className="px-5 py-4 text-ink-soft">{client.phone}</td><td className="px-5 py-4 font-semibold">{client.orders.length}</td><td className="px-5 py-4 font-semibold text-forest">{money(total)}</td><td className="px-5 py-4 text-muted">{latest ? shortDate(latest.created_at) : "—"}</td><td className="px-5 py-4 text-right"><Link href={`/admin/clients/${client.id}`} className="inline-grid size-9 place-items-center rounded-sm border border-stone bg-white text-forest hover:border-gold" aria-label={`Voir ${client.full_name}`}><AdminIcon name="eye" className="size-4" /></Link></td></tr>;
    })}</tbody></table></div>}
    <div className="flex flex-col gap-3 border-t border-stone bg-cream/25 px-5 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between"><p>{filtered.length} client{filtered.length > 1 ? "s" : ""} · page {safePage} sur {pages}</p><div className="flex gap-2"><button disabled={safePage <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="min-h-9 rounded-sm border border-stone bg-white px-4 disabled:opacity-40">Précédent</button><button disabled={safePage >= pages} onClick={() => setPage((value) => Math.min(pages, value + 1))} className="min-h-9 rounded-sm border border-stone bg-white px-4 disabled:opacity-40">Suivant</button></div></div>
  </Panel>;
}
