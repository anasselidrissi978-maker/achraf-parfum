import { PageHeader } from "@/components/admin/AdminUI";
import { ProductForm } from "@/components/admin/ProductForm";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function NewProductPage() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const [{ data: brands }, { data: categories }] = await Promise.all([supabase.from("brands").select("*").order("name"), supabase.from("categories").select("*").order("display_order")]);
  return <><PageHeader eyebrow="Catalogue" title="Nouveau produit" description="Ajoutez les informations essentielles du parfum." /><ProductForm brands={brands ?? []} categories={categories ?? []} /></>;
}

