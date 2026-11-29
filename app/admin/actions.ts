"use server";

import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import type { PostgrestError, SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { cleanConcentration, normalizeGender, normalizeNotes, toDbGender } from "@/lib/perfume";
import type { Database, OrderStatus, PaymentStatus, ProductAvailability, ProductGender } from "@/lib/supabase/database.types";

const text = (formData: FormData, key: string) => String(formData.get(key) ?? "").trim();
const optional = (formData: FormData, key: string) => text(formData, key) || null;
const number = (formData: FormData, key: string) => Number(text(formData, key) || 0);
const list = (formData: FormData, key: string) => text(formData, key).split(",").map((item) => item.trim()).filter(Boolean);

function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Traduit une erreur Postgres/Supabase en message exploitable par l\u2019admin. */
function friendlyDbError(error: PostgrestError, slug: string): string {
  if (error.code === "23505") {
    if (error.message.includes("slug")) {
      return `Le slug \u00ab ${slug} \u00bb est d\u00e9j\u00e0 utilis\u00e9 par un autre produit. Modifiez le champ \u00ab Slug \u00bb (ou le nom du produit) puis r\u00e9essayez.`;
    }
    if (error.message.includes("sku")) {
      return "Cette r\u00e9f\u00e9rence / SKU est d\u00e9j\u00e0 utilis\u00e9e par un autre produit. Changez-la puis r\u00e9essayez.";
    }
    return "Une valeur unique (slug ou r\u00e9f\u00e9rence) est d\u00e9j\u00e0 utilis\u00e9e par un autre produit.";
  }
  if (error.code === "42501" || error.message.toLowerCase().includes("row-level security")) {
    return "Acc\u00e8s refus\u00e9 par la base de donn\u00e9es (permissions). Reconnectez-vous en administrateur puis r\u00e9essayez.";
  }
  return error.message || "Erreur inconnue lors de l\u2019enregistrement.";
}

/** Message affich\u00e9 quand une exception JS (upload, validation\u2026) est lev\u00e9e. */
function friendlyThrown(err: unknown): string {
  if (err instanceof Error) return err.message;
  return "Une erreur inattendue est survenue. Merci de r\u00e9essayer.";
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

async function optimizeImage(file: File) {
  let sharp: typeof import("sharp").default;
  try {
    sharp = (await import("sharp")).default;
  } catch (err) {
    console.error("[admin] sharp indisponible:", err);
    throw new Error(
      "Le traitement d’image (module « sharp ») a échoué sur le serveur. Réessayez, ou contactez le support technique si le problème persiste.",
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    return await sharp(buffer)
      .rotate()
      .resize({
        width: 1800,
        height: 1800,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({
        quality: 95,
        effort: 6,
      })
      .toBuffer();
  } catch (err) {
    console.error("[admin] échec de l’optimisation d’image:", err);
    throw new Error("Impossible de traiter cette image. Vérifiez qu’il s’agit bien d’un fichier JPG, PNG, WebP ou AVIF valide.");
  }
}

async function uploadProductImage(
  supabase: SupabaseClient<Database>,
  formData: FormData,
  slug: string,
) {
  const file = formData.get("image");

  if (!(file instanceof File) || file.size === 0) {
    return optional(formData, "current_image");
  }

  if (file.size > 10 * 1024 * 1024) {
    throw new Error("L’image ne doit pas dépasser 10 Mo.");
  }

  const optimized = await optimizeImage(file);

  const path = `${slug}/${crypto.randomUUID()}.webp`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, optimized, {
      contentType: "image/webp",
      upsert: false,
    });

  if (error) throw new Error(`Échec de l’envoi de l’image : ${error.message}`);

  return supabase.storage
    .from("product-images")
    .getPublicUrl(path).data.publicUrl;
}

async function uploadGallery(
  supabase: SupabaseClient<Database>,
  formData: FormData,
  slug: string,
) {
  const current = list(formData, "current_gallery");

  const files = formData
    .getAll("gallery")
    .filter(
      (value): value is File =>
        value instanceof File && value.size > 0,
    );

  if (!files.length) return current;

  const urls = await Promise.all(
    files.map(async (file) => {
      const optimized = await optimizeImage(file);

      const path = `${slug}/gallery-${crypto.randomUUID()}.webp`;

      const { error } = await supabase.storage
        .from("product-images")
        .upload(path, optimized, {
          contentType: "image/webp",
          upsert: false,
        });

      if (error) throw new Error(`Échec de l’envoi d’une image de galerie : ${error.message}`);

      return supabase.storage
        .from("product-images")
        .getPublicUrl(path).data.publicUrl;
    }),
  );

  return [...current, ...urls];
}

export interface SaveProductState {
  error: string | null;
}

/**
 * Créée/modifie un produit. Compatible `useActionState` : au lieu de faire
 * planter la page (et de perdre le formulaire) sur une erreur Supabase, on
 * renvoie `{ error }` que le formulaire affiche en ligne. `redirect()` n’est
 * appelé que sur le chemin de succès, jamais depuis un bloc try/catch de
 * cette fonction — sinon sa navigation serait avalée comme une erreur.
 */
export async function saveProduct(
  _prevState: SaveProductState,
  formData: FormData,
): Promise<SaveProductState> {
  let supabase: SupabaseClient<Database>;
  try {
    supabase = await requireAdmin();
  } catch (err) {
    unstable_rethrow(err); // laisse passer les redirect() internes (ex. /admin/login)
    return { error: friendlyThrown(err) };
  }

  const id = optional(formData, "id");
  const name = text(formData, "name");
  if (!name) return { error: "Le nom du produit est obligatoire." };
  const slug = slugify(text(formData, "slug") || name);
  const normalizedGender = normalizeGender(text(formData, "gender"));
  if (!normalizedGender) return { error: "Le genre est obligatoire : homme, femme ou mixte." };
  const gender: ProductGender = toDbGender(normalizedGender);
  const brandId = optional(formData, "brand_id");
  if (!brandId) return { error: "La marque est obligatoire. Créez-la d’abord dans Catalogue → Marques si nécessaire." };
  const { data: selectedBrand } = await supabase.from("brands").select("id,is_active").eq("id", brandId).maybeSingle();
  if (!selectedBrand || !selectedBrand.is_active) return { error: "Sélectionnez une marque active existante." };

  let imageUrl: string | null;
  let gallery: string[];
  try {
    imageUrl = await uploadProductImage(supabase, formData, slug);
    gallery = await uploadGallery(supabase, formData, slug);
  } catch (err) {
    return { error: friendlyThrown(err) };
  }

  const stock = Math.max(0, number(formData, "stock"));
  const lowStockThreshold = Math.max(0, number(formData, "low_stock_threshold"));
  const availability: ProductAvailability = stock === 0 ? "out_of_stock" : stock <= lowStockThreshold ? "low_stock" : (text(formData, "availability") as ProductAvailability || "available");
  const payload = {
    name, slug, description: optional(formData, "description"), description_ar: optional(formData, "description_ar"), sku: optional(formData, "sku"),
    price: number(formData, "price"), compare_at_price: optional(formData, "compare_at_price") ? number(formData, "compare_at_price") : null,
    stock, low_stock_threshold: lowStockThreshold, category_id: optional(formData, "category_id"), brand_id: brandId,
    gender, concentration: cleanConcentration(optional(formData, "concentration")),
    size_ml: optional(formData, "size_ml") ? number(formData, "size_ml") : null,
    notes_top: normalizeNotes(list(formData, "notes_top")), notes_heart: normalizeNotes(list(formData, "notes_heart")), notes_base: normalizeNotes(list(formData, "notes_base")),
    image_url: imageUrl, gallery, availability,
    is_active: formData.get("is_active") === "on", is_featured: formData.get("is_featured") === "on",
    display_order: number(formData, "display_order"), seo_title: optional(formData, "seo_title"), seo_description: optional(formData, "seo_description"),
  };

  const result = id
    ? await supabase.from("products").update(payload).eq("id", id)
    : await supabase.from("products").insert(payload);

  if (result.error) {
    return { error: friendlyDbError(result.error as PostgrestError, slug) };
  }

  revalidatePath("/admin/produits");
  revalidatePath("/fr/maisons");
  revalidatePath("/ar/maisons");
  revalidatePath("/fr/boutique");
  revalidatePath("/ar/boutique");
  revalidatePath("/sitemap.xml");
  redirect("/admin/produits");
}

export async function duplicateProduct(formData: FormData) {
  const supabase = await requireAdmin();
  const id = text(formData, "id");
  const { data: source, error: readError } = await supabase.from("products").select("*").eq("id", id).single();
  if (readError || !source) throw new Error(readError?.message ?? "Produit introuvable.");
  const { id: _id, created_at: _createdAt, updated_at: _updatedAt, ...copy } = source;
  void _id; void _createdAt; void _updatedAt;
  const suffix = crypto.randomUUID().slice(0, 6);
  const { error } = await supabase.from("products").insert({ ...copy, name: `${source.name} — copie`, slug: `${source.slug}-copie-${suffix}`, sku: source.sku ? `${source.sku}-${suffix}` : null, is_active: false });
  if (error) throw new Error(error.message);
  revalidatePath("/admin/produits");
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
  const payload = { name, slug: slugify(text(formData, "slug") || name), logo_url: optional(formData, "logo_url"), display_order: number(formData, "display_order"), is_active: formData.get("is_active") === "on" };
  const result = id ? await supabase.from("brands").update(payload).eq("id", id) : await supabase.from("brands").insert(payload);
  if (result.error) throw new Error(result.error.message);
  revalidatePath("/admin/marques");
  revalidatePath("/fr/maisons");
  revalidatePath("/ar/maisons");
  revalidatePath("/sitemap.xml");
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
  const status = text(formData, "status") as OrderStatus;
  const { error } = await supabase.from("orders").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  const { data: { user } } = await supabase.auth.getUser();
  const { error: historyError } = await supabase.from("order_status_history").insert({ order_id: id, status, note: optional(formData, "status_note"), created_by: user?.id ?? null });
  if (historyError) throw new Error(historyError.message);
  revalidatePath("/admin/commandes");
  revalidatePath(`/admin/commandes/${id}`);
}

export async function updatePaymentStatus(formData: FormData) {
  const supabase = await requireAdmin();
  const id = text(formData, "id");
  const { error } = await supabase.from("orders").update({ payment_status: text(formData, "payment_status") as PaymentStatus, payment_method: optional(formData, "payment_method") }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/commandes");
  revalidatePath(`/admin/commandes/${id}`);
}

export async function saveSettings(formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("store_settings").upsert({
    id: 1, store_name: text(formData, "store_name") || "Achraf Parfum", whatsapp: optional(formData, "whatsapp"), phone: optional(formData, "phone"), address: optional(formData, "address"),
    instagram: optional(formData, "instagram"), facebook: optional(formData, "facebook"), opening_hours: optional(formData, "opening_hours"),
    logo_url: optional(formData, "logo_url"), banner_url: optional(formData, "banner_url"),
    delivery_fee: number(formData, "delivery_fee"), free_delivery_from: optional(formData, "free_delivery_from") ? number(formData, "free_delivery_from") : null,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/admin/parametres");
}
