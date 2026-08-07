import Link from "next/link";
import { PageHeader } from "@/components/admin/AdminUI";
import { ProductTable } from "@/components/admin/ProductTable";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data: products } = await supabase.from("products").select("*, brands(name), categories(name)").order("created_at", { ascending: false });
  const { q = "" } = await searchParams;
  return <>
    <PageHeader
      eyebrow="Catalogue"
      title="Produits"
      description="Gérez chaque parfum, sa présentation, son prix et sa disponibilité."
      action={{ label: "Nouveau produit", href: "/admin/produits/nouveau" }}
    >
      <Link href="/admin/produits/import" className="inline-flex h-11 items-center gap-2 rounded-sm border border-stone bg-white px-4 text-sm font-medium text-ink-soft transition hover:border-gold hover:text-gold-dark">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
        Importer
      </Link>
    </PageHeader>
    <ProductTable products={products ?? []} initialQuery={q} />
  </>;
}
