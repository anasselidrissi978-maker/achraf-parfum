"use server";

import { read, utils } from "xlsx";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { cleanConcentration, normalizeGender, normalizeNotes, toDbGender } from "@/lib/perfume";
import type { ProductGender, ProductAvailability } from "@/lib/supabase/database.types";

export type ImportRowResult = {
  row: number;
  name: string;
  sku: string | null;
  status: "created" | "skipped" | "error";
  reason?: string;
};

export type ImportReport = {
  total: number;
  created: number;
  skipped: number;
  errors: number;
  rows: ImportRowResult[];
};

function slugify(v: string) {
  return v.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function str(v: unknown): string {
  return String(v ?? "").trim();
}

function num(v: unknown): number {
  const n = parseFloat(String(v ?? "").replace(/[^\d.,-]/g, "").replace(",", "."));
  return isNaN(n) ? 0 : n;
}

function bool(v: unknown): boolean {
  const s = String(v ?? "").toLowerCase().trim();
  return ["oui", "yes", "true", "1", "actif", "active"].includes(s);
}

function list(v: unknown): string[] {
  const s = str(v);
  if (!s) return [];
  return s.split(/[,;|]+/).map((x) => x.trim()).filter(Boolean);
}

function col(row: Record<string, unknown>, ...keys: string[]): string {
  for (const k of keys) {
    const val = row[k] ?? row[k.toLowerCase()] ?? row[k.toUpperCase()];
    if (val !== undefined && val !== null && str(val) !== "") return str(val);
  }
  return "";
}

async function requireAdmin() {
  if (!isSupabaseConfigured) throw new Error("Supabase non configuré.");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") throw new Error("Accès administrateur requis.");
  return supabase;
}

function normalizeRow(raw: Record<string, unknown>): Record<string, string> {
  const normalized: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    normalized[k.toLowerCase().trim().replace(/\s+/g, "_").replace(/[éèê]/g, "e").replace(/[àâ]/g, "a").replace(/[ôo]/g, "o").replace(/[îi]/g, "i").replace(/[ùûu]/g, "u").replace(/ç/g, "c").replace(/[^a-z0-9_]/g, "_")] = str(v);
  }
  return normalized;
}

export async function importProducts(formData: FormData): Promise<ImportReport> {
  const supabase = await requireAdmin();

  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) throw new Error("Aucun fichier fourni.");
  if (file.size > 10 * 1024 * 1024) throw new Error("Fichier trop volumineux (max 10 Mo).");

  const ext = file.name.split(".").pop()?.toLowerCase();
  if (!["xlsx", "xls", "csv"].includes(ext ?? "")) throw new Error("Format non supporté. Utilisez .xlsx ou .csv");

  const buffer = Buffer.from(await file.arrayBuffer());

  let rows: Record<string, unknown>[];
  try {
    const wb = read(buffer, { type: "buffer", cellDates: true });
    const ws = wb.Sheets[wb.SheetNames[0]];
    rows = utils.sheet_to_json(ws, { defval: "" });
  } catch {
    throw new Error("Impossible de lire le fichier. Vérifiez qu'il n'est pas corrompu.");
  }

  if (rows.length === 0) throw new Error("Le fichier est vide ou ne contient pas de données.");
  if (rows.length > 500) throw new Error("Import limité à 500 lignes par fichier.");

  const [{ data: brands }, { data: categories }, { data: existingProducts }] = await Promise.all([
    supabase.from("brands").select("id, name"),
    supabase.from("categories").select("id, name"),
    supabase.from("products").select("sku, slug"),
  ]);

  const brandMap = new Map((brands ?? []).map((b) => [b.name.toLowerCase().trim(), b.id]));
  const categoryMap = new Map((categories ?? []).map((c) => [c.name.toLowerCase().trim(), c.id]));
  const existingSkus = new Set((existingProducts ?? []).map((p) => p.sku?.toLowerCase()).filter(Boolean));
  const existingSlugs = new Set((existingProducts ?? []).map((p) => p.slug.toLowerCase()));

  const results: ImportRowResult[] = [];
  let created = 0;
  let skipped = 0;
  let errors = 0;

  const sessionSlugs = new Set<string>();
  const sessionSkus = new Set<string>();

  for (let i = 0; i < rows.length; i++) {
    const rowNum = i + 2;
    const r = normalizeRow(rows[i] as Record<string, unknown>);

    const name = col(r, "nom", "name", "produit");
    if (!name) {
      errors++;
      results.push({ row: rowNum, name: "—", sku: null, status: "error", reason: "Nom manquant" });
      continue;
    }

    const rawSku = col(r, "sku", "reference", "ref");
    const sku = rawSku || null;

    if (sku && (existingSkus.has(sku.toLowerCase()) || sessionSkus.has(sku.toLowerCase()))) {
      skipped++;
      results.push({ row: rowNum, name, sku, status: "skipped", reason: `SKU « ${sku} » déjà existant` });
      continue;
    }

    let slug = slugify(col(r, "slug") || name);
    const baseSlug = slug;
    let slugSuffix = 1;
    while (existingSlugs.has(slug) || sessionSlugs.has(slug)) {
      slug = `${baseSlug}-${slugSuffix++}`;
    }

    const brandName = col(r, "marque", "brand");
    let brandId: string | null = null;
    if (brandName) {
      brandId = brandMap.get(brandName.toLowerCase().trim()) ?? null;
      if (!brandId) {
        errors++;
        results.push({ row: rowNum, name, sku, status: "error", reason: `Marque « ${brandName} » introuvable. Créez-la d'abord dans Marques.` });
        continue;
      }
    }

    const categoryName = col(r, "categorie", "category", "catégorie");
    let categoryId: string | null = null;
    if (categoryName) {
      categoryId = categoryMap.get(categoryName.toLowerCase().trim()) ?? null;
      if (!categoryId) {
        errors++;
        results.push({ row: rowNum, name, sku, status: "error", reason: `Catégorie « ${categoryName} » introuvable. Créez-la d'abord dans Catégories.` });
        continue;
      }
    }

    // Genre obligatoire : plus de repli silencieux vers « unisexe ».
    const genderRaw = col(r, "genre", "gender");
    const normalizedGender = normalizeGender(genderRaw);
    if (!normalizedGender) {
      errors++;
      results.push({ row: rowNum, name, sku, status: "error", reason: genderRaw ? `Genre « ${genderRaw} » non reconnu : homme, femme ou mixte.` : "Genre manquant : homme, femme ou mixte." });
      continue;
    }
    const gender: ProductGender = toDbGender(normalizedGender);

    const price = num(col(r, "prix", "price"));
    const compareAtPrice = num(col(r, "ancien_prix", "prix_barre", "compare_at_price", "promo"));
    const stock = Math.max(0, Math.round(num(col(r, "stock")) || 10));
    const lowStockThreshold = Math.max(0, Math.round(num(col(r, "seuil_stock", "low_stock_threshold")) || 5));
    const availability: ProductAvailability = stock === 0 ? "out_of_stock" : stock <= lowStockThreshold ? "low_stock" : "available";
    const isActive = col(r, "actif", "active", "is_active", "statut") ? bool(col(r, "actif", "active", "is_active", "statut")) : true;
    const isFeatured = bool(col(r, "vedette", "featured", "is_featured"));

    const payload = {
      name,
      slug,
      sku: sku || null,
      description: col(r, "description", "desc") || null,
      description_ar: col(r, "description_ar", "description_arabe") || null,
      price,
      compare_at_price: compareAtPrice > 0 ? compareAtPrice : null,
      stock,
      low_stock_threshold: lowStockThreshold,
      brand_id: brandId,
      category_id: categoryId,
      gender,
      concentration: cleanConcentration(col(r, "concentration")),
      size_ml: num(col(r, "taille_ml", "size_ml", "volume")) || null,
      olfactory_family: col(r, "famille_olfactive", "olfactory_family") || null,
      notes_top: normalizeNotes(list(col(r, "notes_tete", "notes_top", "notes_tête"))),
      notes_heart: normalizeNotes(list(col(r, "notes_coeur", "notes_heart", "notes_cœur"))),
      notes_base: normalizeNotes(list(col(r, "notes_fond", "notes_base"))),
      image_url: col(r, "image_url", "image", "photo") || null,
      gallery: list(col(r, "galerie", "gallery", "images")).filter(Boolean),
      availability,
      is_active: isActive,
      is_featured: isFeatured,
      display_order: num(col(r, "ordre", "display_order")) || 0,
      seo_title: col(r, "seo_titre", "seo_title") || null,
      seo_description: col(r, "seo_description", "meta_description") || null,
    };

    const { error } = await supabase.from("products").insert(payload);
    if (error) {
      errors++;
      results.push({ row: rowNum, name, sku, status: "error", reason: error.message });
      continue;
    }

    created++;
    sessionSlugs.add(slug);
    if (sku) sessionSkus.add(sku.toLowerCase());
    results.push({ row: rowNum, name, sku, status: "created" });
  }

  revalidatePath("/admin/produits");

  return { total: rows.length, created, skipped, errors, rows: results };
}

export async function downloadImportTemplate(): Promise<never> {
  redirect("/admin/produits/import/modele.xlsx");
}
