import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/AdminUI";
import { ProductForm } from "@/components/admin/ProductForm";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  if (!isSupabaseConfigured) return null;
  const { id } = await params; const supabase = await createClient();
  const [{ data: product }, { data: brands }, { data: categories }] = await Promise.all([supabase.from("products").select("*").eq("id", id).single(), supabase.from("brands").select("*").order("name"), supabase.from("categories").select("*").order("display_order")]);
  if (!product) notFound();
  return <><PageHeader eyebrow="Catalogue" title={product.name} description="Modifiez les informations, le stock ou la disponibilité." /><ProductForm product={product} brands={brands ?? []} categories={categories ?? []} /></>;
}

