"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "@/app/admin/actions";
import { AdminIcon, type AdminIconName } from "./AdminIcon";

const navigation: { href: string; label: string; icon: AdminIconName }[] = [
  { href: "/admin", label: "Vue d’ensemble", icon: "dashboard" },
  { href: "/admin/produits", label: "Produits", icon: "products" },
  { href: "/admin/commandes", label: "Commandes", icon: "orders" },
  { href: "/admin/clients", label: "Clients", icon: "clients" },
  { href: "/admin/marques", label: "Marques", icon: "brands" },
  { href: "/admin/categories", label: "Catégories", icon: "categories" },
  { href: "/admin/parametres", label: "Paramètres", icon: "settings" },
];

export function AdminShell({ children, email }: { children: React.ReactNode; email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const sidebar = (
    <aside className="flex h-full w-[280px] flex-col bg-forest-deep text-ivory">
      <div className="flex h-24 items-center justify-between border-b border-white/10 px-7">
        <Link href="/admin" onClick={() => setOpen(false)}>
          <span className="block font-display text-2xl tracking-[0.08em] text-gold-light">ACHRAF</span>
          <span className="block text-[9px] uppercase tracking-[0.34em] text-white/45">Administration</span>
        </Link>
        <button type="button" onClick={() => setOpen(false)} className="p-2 lg:hidden" aria-label="Fermer le menu">
          <AdminIcon name="close" className="size-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-7" aria-label="Administration">
        {navigation.map((item) => {
          const active = item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`flex min-h-12 items-center gap-3 rounded-sm px-4 text-sm transition-colors duration-200 ${active ? "bg-white/10 text-gold-light" : "text-white/65 hover:bg-white/5 hover:text-white"}`}>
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
    <div className="min-h-dvh bg-[#f5f6f3] font-sans text-ink" dir="ltr">
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block">{sidebar}</div>
      {open && <button aria-label="Fermer le menu" className="fixed inset-0 z-40 bg-forest-deep/55 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />}
      <div className={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-out lg:hidden ${open ? "translate-x-0" : "-translate-x-full"}`}>{sidebar}</div>

      <div className="lg:pl-[280px]">
        <header className="sticky top-0 z-30 flex h-18 items-center justify-between border-b border-stone bg-white/90 px-5 backdrop-blur-md sm:px-8 lg:px-10">
          <button type="button" onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-sm border border-stone lg:hidden" aria-label="Ouvrir le menu">
            <AdminIcon name="menu" className="size-5" />
          </button>
          <p className="hidden text-xs uppercase tracking-[0.18em] text-muted sm:block">Achraf Parfum</p>
          <Link href="/" target="_blank" className="text-xs font-medium text-forest transition-colors hover:text-gold-dark">Voir la boutique ↗</Link>
        </header>
        <main className="mx-auto w-full max-w-[1500px] p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}

