"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Database } from "@/lib/supabase/database.types";
import { AdminIcon } from "./AdminIcon";
import { EmptyState, money, Panel, shortDate, StatusBadge } from "./AdminUI";

type Order = Database["public"]["Tables"]["orders"]["Row"] & { customers: { full_name: string; phone: string } | null };
const PAGE_SIZE = 10;

export function OrdersTable({ orders }: { orders: Order[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [payment, setPayment] = useState("all");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("fr");
    return orders.filter((order) => {
      const queryMatch = !needle || [order.order_number, order.customers?.full_name, order.customers?.phone, order.city].some((value) => value?.toLocaleLowerCase("fr").includes(needle));
      return queryMatch && (status === "all" || order.status === status) && (payment === "all" || order.payment_status === payment);
    });
  }, [orders, payment, query, status]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const reset = () => setPage(1);

  return <Panel className="overflow-hidden">
    <div className="flex flex-col gap-3 border-b border-gold/15 bg-cream/35 p-4 xl:flex-row xl:items-center">
      <div className="relative min-w-0 flex-1"><AdminIcon name="search" className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-sage" /><input value={query} onChange={(event) => { setQuery(event.target.value); reset(); }} placeholder="N° commande, client, téléphone, ville…" className="h-11 w-full rounded-sm border border-stone bg-white pl-10 pr-4 text-sm outline-none focus:border-gold" /></div>
      <select value={status} onChange={(event) => { setStatus(event.target.value); reset(); }} aria-label="Filtrer par statut" className="h-11 rounded-sm border border-stone bg-white px-3 text-xs text-ink-soft outline-none focus:border-gold"><option value="all">Tous les statuts</option><option value="new">Nouvelle</option><option value="preparing">En préparation</option><option value="shipped">Expédiée</option><option value="delivered">Livrée</option><option value="cancelled">Annulée</option></select>
      <select value={payment} onChange={(event) => { setPayment(event.target.value); reset(); }} aria-label="Filtrer par paiement" className="h-11 rounded-sm border border-stone bg-white px-3 text-xs text-ink-soft outline-none focus:border-gold"><option value="all">Tous les paiements</option><option value="paid">Payées</option><option value="unpaid">Impayées</option><option value="partial">Partiellement payées</option></select>
    </div>
    {!visible.length ? <EmptyState title="Aucune commande trouvée" description="Les commandes correspondant aux filtres apparaîtront ici." /> : <div className="overflow-x-auto"><table className="w-full min-w-[1080px] text-left text-sm"><thead className="bg-white text-[10px] uppercase tracking-[0.13em] text-muted"><tr><th className="px-5 py-3 font-semibold">Numéro</th><th className="px-5 py-3 font-semibold">Client</th><th className="px-5 py-3 font-semibold">Ville</th><th className="px-5 py-3 font-semibold">Date</th><th className="px-5 py-3 font-semibold">Montant</th><th className="px-5 py-3 font-semibold">Paiement</th><th className="px-5 py-3 font-semibold">Statut</th><th className="px-5 py-3 text-right font-semibold">Action</th></tr></thead><tbody className="divide-y divide-stone">{visible.map((order) => <tr key={order.id} className="transition hover:bg-sage-tint/40"><td className="px-5 py-4"><Link className="font-semibold text-forest hover:text-gold-dark" href={`/admin/commandes/${order.id}`}>{order.order_number}</Link></td><td className="px-5 py-4"><p className="font-medium">{order.customers?.full_name ?? "Client supprimé"}</p><p className="text-[11px] text-muted">{order.customers?.phone ?? "—"}</p></td><td className="px-5 py-4 text-ink-soft">{order.city ?? "—"}</td><td className="px-5 py-4 text-muted">{shortDate(order.created_at)}</td><td className="px-5 py-4 font-semibold">{money(order.total)}</td><td className="px-5 py-4"><StatusBadge value={order.payment_status} /></td><td className="px-5 py-4"><StatusBadge value={order.status} /></td><td className="px-5 py-4 text-right"><Link href={`/admin/commandes/${order.id}`} className="inline-grid size-9 place-items-center rounded-sm border border-stone bg-white text-forest transition hover:border-gold" aria-label={`Voir ${order.order_number}`}><AdminIcon name="eye" className="size-4" /></Link></td></tr>)}</tbody></table></div>}
    <div className="flex flex-col gap-3 border-t border-stone bg-cream/25 px-5 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between"><p>{filtered.length} commande{filtered.length > 1 ? "s" : ""} · page {safePage} sur {pages}</p><div className="flex gap-2"><button disabled={safePage <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="min-h-9 rounded-sm border border-stone bg-white px-4 disabled:opacity-40">Précédent</button><button disabled={safePage >= pages} onClick={() => setPage((value) => Math.min(pages, value + 1))} className="min-h-9 rounded-sm border border-stone bg-white px-4 disabled:opacity-40">Suivant</button></div></div>
  </Panel>;
}
