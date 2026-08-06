import { PageHeader } from "@/components/admin/AdminUI";
import { ProductTable } from "@/components/admin/ProductTable";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data: products } = await supabase.from("products").select("*, brands(name), categories(name)").order("created_at", { ascending: false });
  const { q = "" } = await searchParams;
  return <><PageHeader eyebrow="Catalogue" title="Produits" description="Gérez chaque parfum, sa présentation, son prix et sa disponibilité." action={{ label: "Nouveau produit", href: "/admin/produits/nouveau" }} /><ProductTable products={products ?? []} initialQuery={q} /></>;
}
