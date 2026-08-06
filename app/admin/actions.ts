"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { OrderStatus, ProductAvailability, ProductGender } from "@/lib/supabase/database.types";

const text = (formData: FormData, key: string) => String(formData.get(key) ?? "").trim();
const optional = (formData: FormData, key: string) => text(formData, key) || null;
const number = (formData: FormData, key: string) => Number(text(formData, key) || 0);
const list = (formData: FormData, key: string) => text(formData, key).split(",").map((item) => item.trim()).filter(Boolean);

function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

async function requireAdmin() {
  if (!isSupabaseConfigured) throw new Error("Supabase n’est pas configuré.");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") throw new Error("Accès administrateur requis.");
  return supabase;
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

async function uploadProductImage(formData: FormData, slug: string) {
  const file = formData.get("image");
  if (!(file instanceof File) || file.size === 0) return optional(formData, "current_image");
  if (file.size > 5 * 1024 * 1024) throw new Error("L’image ne doit pas dépasser 5 Mo.");
  if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) throw new Error("Format d’image non accepté.");

  const supabase = await requireAdmin();
  const extension = file.name.split(".").pop()?.toLowerCase() || "webp";
  const path = `${slug}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from("product-images").upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(error.message);
  return supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
}

export async function saveProduct(formData: FormData) {
  const supabase = await requireAdmin();
  const id = optional(formData, "id");
  const name = text(formData, "name");
  if (!name) throw new Error("Le nom du produit est obligatoire.");
  const slug = slugify(text(formData, "slug") || name);
  const imageUrl = await uploadProductImage(formData, slug);
  const payload = {
    name, slug, description: optional(formData, "description"), sku: optional(formData, "sku"),
    price: number(formData, "price"), compare_at_price: optional(formData, "compare_at_price") ? number(formData, "compare_at_price") : null,
    stock: number(formData, "stock"), category_id: optional(formData, "category_id"), brand_id: optional(formData, "brand_id"),
    gender: text(formData, "gender") as ProductGender, concentration: optional(formData, "concentration"),
    size_ml: optional(formData, "size_ml") ? number(formData, "size_ml") : null,
    notes_top: list(formData, "notes_top"), notes_heart: list(formData, "notes_heart"), notes_base: list(formData, "notes_base"),
    image_url: imageUrl, availability: text(formData, "availability") as ProductAvailability,
    is_active: formData.get("is_active") === "on",
  };
  const result = id ? await supabase.from("products").update(payload).eq("id", id) : await supabase.from("products").insert(payload);
  if (result.error) throw new Error(result.error.message);
  revalidatePath("/admin/produits");
  redirect("/admin/produits");
}

export async function deleteProduct(formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("products").delete().eq("id", text(formData, "id"));
  if (error) throw new Error(error.message);
  revalidatePath("/admin/produits");
}

export async function saveBrand(formData: FormData) {
  const supabase = await requireAdmin();
  const id = optional(formData, "id");
  const name = text(formData, "name");
  const payload = { name, slug: slugify(text(formData, "slug") || name), logo_url: optional(formData, "logo_url"), is_active: formData.get("is_active") === "on" };
  const result = id ? await supabase.from("brands").update(payload).eq("id", id) : await supabase.from("brands").insert(payload);
  if (result.error) throw new Error(result.error.message);
  revalidatePath("/admin/marques");
}

export async function deleteBrand(formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("brands").delete().eq("id", text(formData, "id"));
  if (error) throw new Error(error.message);
  revalidatePath("/admin/marques");
}

export async function saveCategory(formData: FormData) {
  const supabase = await requireAdmin();
  const id = optional(formData, "id");
  const name = text(formData, "name");
  const payload = { name, slug: slugify(text(formData, "slug") || name), description: optional(formData, "description"), display_order: number(formData, "display_order"), is_active: formData.get("is_active") === "on" };
  const result = id ? await supabase.from("categories").update(payload).eq("id", id) : await supabase.from("categories").insert(payload);
  if (result.error) throw new Error(result.error.message);
  revalidatePath("/admin/categories");
}

export async function deleteCategory(formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("categories").delete().eq("id", text(formData, "id"));
  if (error) throw new Error(error.message);
  revalidatePath("/admin/categories");
}

export async function updateOrderStatus(formData: FormData) {
  const supabase = await requireAdmin();
  const id = text(formData, "id");
  const { error } = await supabase.from("orders").update({ status: text(formData, "status") as OrderStatus }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/commandes");
  revalidatePath(`/admin/commandes/${id}`);
}

export async function saveSettings(formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("store_settings").upsert({
    id: 1, whatsapp: optional(formData, "whatsapp"), phone: optional(formData, "phone"), address: optional(formData, "address"),
    delivery_fee: number(formData, "delivery_fee"), free_delivery_from: optional(formData, "free_delivery_from") ? number(formData, "free_delivery_from") : null,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/admin/parametres");
}

