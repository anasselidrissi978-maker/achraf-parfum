import Link from "next/link";
import { AdminIcon } from "./AdminIcon";

export function PageHeader({ eyebrow, title, description, action, children }: { eyebrow?: string; title: string; description?: string; action?: { label: string; href: string }; children?: React.ReactNode }) {
  return <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
    <div>
      {eyebrow && <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">{eyebrow}</p>}
      <h1 className="font-display text-4xl font-normal text-forest-deep sm:text-5xl">{title}</h1>
      {description && <p className="mt-2 max-w-2xl text-sm text-muted">{description}</p>}
    </div>
    <div className="flex items-center gap-3">
      {children}
      {action && <Link href={action.href} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-forest px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-forest-soft"><AdminIcon name="plus" className="size-4" />{action.label}</Link>}
    </div>
  </div>;
}

export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-md border border-stone bg-white shadow-whisper ${className}`}>{children}</section>;
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return <div className="px-6 py-16 text-center"><p className="font-display text-2xl text-forest-deep">{title}</p><p className="mx-auto mt-2 max-w-md text-sm text-muted">{description}</p></div>;
}

export function StatusBadge({ value }: { value: string }) {
  const labels: Record<string, string> = {
    new: "Nouvelle", confirmed: "Confirmée", preparing: "En préparation", shipped: "Expédiée", delivered: "Livrée", cancelled: "Annulée",
    available: "Disponible", low_stock: "Stock faible", out_of_stock: "Rupture", draft: "Brouillon", paid: "Payée", unpaid: "Impayée", partial: "Partielle",
  };
  const colors: Record<string, string> = {
    new: "bg-blue-50 text-blue-700", confirmed: "bg-violet-50 text-violet-700", preparing: "bg-amber-50 text-amber-700", shipped: "bg-cyan-50 text-cyan-700", delivered: "bg-emerald-50 text-emerald-700", cancelled: "bg-red-50 text-red-700",
    available: "bg-emerald-50 text-emerald-700", low_stock: "bg-amber-50 text-amber-700", out_of_stock: "bg-red-50 text-red-700", draft: "bg-stone/50 text-muted",
    paid: "bg-emerald-50 text-emerald-700", unpaid: "bg-red-50 text-red-700", partial: "bg-amber-50 text-amber-700",
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${colors[value] ?? "bg-stone/50 text-muted"}`}>{labels[value] ?? value}</span>;
}

export const inputClass = "min-h-11 w-full rounded-sm border border-stone bg-white px-3.5 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15 disabled:bg-stone/30";
export const labelClass = "mb-1.5 block text-xs font-semibold text-ink-soft";
export const primaryButtonClass = "inline-flex min-h-11 items-center justify-center rounded-sm bg-forest px-6 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-forest-soft disabled:cursor-not-allowed disabled:opacity-50";
export const secondaryButtonClass = "inline-flex min-h-10 items-center justify-center rounded-sm border border-stone bg-white px-4 text-xs font-medium text-ink-soft transition-colors hover:border-sage hover:text-forest";

export function money(value: number) { return new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(value); }
export function shortDate(value: string) { return new Intl.DateTimeFormat("fr-MA", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)); }
