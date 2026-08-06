"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "@/app/admin/actions";
import { AdminIcon, type AdminIconName } from "./AdminIcon";

const navigation: { href: string; label: string; icon: AdminIconName }[] = [
  { href: "/admin", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/produits", label: "Produits", icon: "products" },
  { href: "/admin/commandes", label: "Commandes", icon: "orders" },
  { href: "/admin/stocks", label: "Stocks", icon: "stocks" },
  { href: "/admin/clients", label: "Clients", icon: "clients" },
  { href: "/admin/marques", label: "Marques", icon: "brands" },
  { href: "/admin/categories", label: "Catégories", icon: "categories" },
  { href: "/admin/statistiques", label: "Statistiques", icon: "stats" },
  { href: "/admin/parametres", label: "Paramètres", icon: "settings" },
];

export function AdminShell({ children, email, alertCount = 0 }: { children: React.ReactNode; email: string; alertCount?: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const sidebar = (
    <aside className="flex h-full w-[280px] flex-col bg-forest-deep text-ivory">
      <div className="flex h-24 items-center justify-between border-b border-gold/15 px-7">
        <Link href="/admin" onClick={() => setOpen(false)}>
          <span className="block font-display text-2xl tracking-[0.08em] text-gold-light">ACHRAF PARFUM</span>
          <span className="mt-0.5 block text-[8px] uppercase tracking-[0.38em] text-white/40">Maison de parfumerie</span>
        </Link>
        <button type="button" onClick={() => setOpen(false)} className="p-2 lg:hidden" aria-label="Fermer le menu">
          <AdminIcon name="close" className="size-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-7" aria-label="Administration">
        {navigation.map((item) => {
          const active = item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`group relative flex min-h-12 items-center gap-3 rounded-sm px-4 text-[13px] transition-all duration-300 ${active ? "bg-white/10 text-gold-light" : "text-white/60 hover:translate-x-0.5 hover:bg-white/5 hover:text-white"}`}>
              {active && <span className="absolute inset-y-2 left-0 w-px bg-gold" />}
              <AdminIcon name={item.icon} className="size-[18px] shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-5">
        <p className="truncate px-2 text-xs text-white/45">{email}</p>
        <form action={signOut} className="mt-3">
          <button className="flex min-h-11 w-full items-center gap-3 rounded-sm px-2 text-sm text-white/65 transition-colors hover:text-white">
            <AdminIcon name="logout" className="size-[18px]" /> Déconnexion
          </button>
        </form>
      </div>
    </aside>
  );

  return (
    <div className="min-h-dvh bg-ivory font-sans text-ink" dir="ltr">
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block">{sidebar}</div>
      {open && <button aria-label="Fermer le menu" className="fixed inset-0 z-40 bg-forest-deep/55 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />}
      <div className={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-out lg:hidden ${open ? "translate-x-0" : "-translate-x-full"}`}>{sidebar}</div>

      <div className="lg:pl-[280px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center gap-4 border-b border-gold/15 bg-cream/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <button type="button" onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-sm border border-stone lg:hidden" aria-label="Ouvrir le menu">
            <AdminIcon name="menu" className="size-5" />
          </button>
          <form action="/admin/produits" className="relative hidden w-full max-w-md md:block">
            <AdminIcon name="search" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-sage" />
            <input name="q" aria-label="Rechercher" placeholder="Rechercher un produit…" className="h-11 w-full rounded-sm border border-gold/15 bg-white/65 pl-10 pr-4 text-xs outline-none transition focus:border-gold focus:bg-white" />
          </form>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 border-r border-gold/20 pr-4 text-[11px] text-muted xl:flex"><AdminIcon name="calendar" className="size-4 text-gold-dark" />{new Intl.DateTimeFormat("fr-MA", { day: "2-digit", month: "long", year: "numeric" }).format(new Date())}</div>
            <Link href="/admin/stocks" className="relative grid size-10 place-items-center rounded-full border border-gold/20 bg-white/60 text-forest transition hover:bg-white" aria-label={`${alertCount} alertes stock`}><AdminIcon name="bell" className="size-[18px]" />{alertCount > 0 && <span className="absolute -right-1 -top-1 grid min-w-4 place-items-center rounded-full bg-gold px-1 text-[9px] font-bold leading-4 text-forest-deep">{alertCount}</span>}</Link>
            <div className="hidden items-center gap-3 sm:flex"><div className="grid size-10 place-items-center rounded-full bg-forest font-display text-lg text-gold-light">A</div><div className="hidden xl:block"><p className="text-xs font-semibold text-forest-deep">Achraf</p><p className="max-w-36 truncate text-[10px] text-muted">{email}</p></div></div>
            <Link href="/" target="_blank" className="hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:text-gold-dark 2xl:block">Boutique ↗</Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1560px] p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
