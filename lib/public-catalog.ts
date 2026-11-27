import { unstable_noStore as noStore } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { Database } from "@/lib/supabase/database.types";
import type { Product } from "@/lib/types";
import {
  cleanText,
  familyTags,
  normalizeConcentration,
  normalizeGender,
  normalizeNotes,
} from "@/lib/perfume";

type ProductRow = Database["public"]["Tables"]["products"]["Row"];
type BrandRow = Database["public"]["Tables"]["brands"]["Row"];
type CategoryRow = Database["public"]["Tables"]["categories"]["Row"];
type JoinedProduct = ProductRow & {
  brands: Pick<BrandRow, "name" | "slug"> | null;
  categories: Pick<CategoryRow, "name" | "slug"> | null;
};

export type PublicBrand = Pick<BrandRow, "id" | "name" | "slug" | "logo_url" | "display_order"> & {
  count: number;
};

export type PublicCategory = Pick<CategoryRow, "id" | "name" | "slug" | "display_order">;

export type PublicCatalog = {
  products: Product[];
  brands: PublicBrand[];
  categories: PublicCategory[];
};

// Supabase limite les réponses par défaut à 1 000 lignes. Parcourir les pages
// évite de tronquer aussi bien la boutique que les fiches du sitemap.
const PRODUCT_PAGE_SIZE = 1000;

const slugify = (value: string) => value
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const imageFallback = "/img/product-placeholder.svg";

function mapProduct(row: JoinedProduct): Product {
  const orderedGallery = Array.from(new Set([row.image_url, ...row.gallery].filter(Boolean))) as string[];
  const primaryImage = orderedGallery[0] ?? imageFallback;
  // La catégorie (homme/femme/unisexe) n'est pas une famille olfactive : aucun repli.
  const familyLabel = cleanText(row.olfactory_family) ?? "";
  // « 8 h » / « 3 jours » saisis comme concentration ne sont jamais affichés comme telle.
  const concentration = normalizeConcentration(row.concentration);
  const description = cleanText(row.description) ?? "";
  const status = row.availability === "draft" || row.availability === "out_of_stock"
    ? "soon"
    : row.availability === "low_stock" ? "low" : "in";

  return {
    id: row.id,
    slug: row.slug,
    name: cleanText(row.name) ?? row.slug,
    house: row.brands?.slug ?? "sans-marque",
    brandName: cleanText(row.brands?.name) ?? "",
    category: row.categories?.slug ?? "sans-categorie",
    categoryLabel: row.categories?.name ?? "",
    inspiredBy: null,
    inspiredHouse: null,
    inspiredSlug: null,
    // Contrainte base : homme | femme | unisexe → boutique : homme | femme | mixte.
    gender: normalizeGender(row.gender) ?? "mixte",
    family: familyLabel ? slugify(familyLabel) : "",
    familyLabel,
    familyTags: familyTags(familyLabel),
    familyDesc: description,
    notes: {
      top: normalizeNotes(row.notes_top),
      heart: normalizeNotes(row.notes_heart),
      base: normalizeNotes(row.notes_base),
    },
    concentration: concentration?.code ?? "",
    concentrationLabel: concentration?.label ?? "",
    size: row.size_ml && row.size_ml > 0 ? row.size_ml : 0,
    price: Number(row.price) > 0 ? Number(row.price) : 0,
    compareAt: row.compare_at_price === null ? null : Number(row.compare_at_price),
    rating: 0,
    reviewCount: 0,
    stock: row.stock,
    status,
    seasons: [],
    occasions: [],
    intensity: 0,
    longevity: 0,
    sillage: 0,
    colors: [],
    isNew: false,
    isBestSeller: row.is_featured,
    images: { hero: primaryImage, card: primaryImage, compare: primaryImage },
    gallery: orderedGallery.length ? orderedGallery : [primaryImage],
    description,
    descriptionAr: cleanText(row.description_ar),
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
  };
}

export async function getPublicCatalog(): Promise<PublicCatalog> {
  noStore();
  if (!isSupabaseConfigured) {
    throw new Error("Public catalog unavailable: Supabase environment is missing");
  }

  const supabase = await createClient();
  const [{ data: brandRows, error: brandsError }, { data: categoryRows, error: categoriesError }] = await Promise.all([
    supabase.from("brands").select("id, name, slug, logo_url, display_order").eq("is_active", true).order("display_order").order("name"),
    supabase.from("categories").select("id, name, slug, display_order").eq("is_active", true).order("display_order").order("name"),
  ]);

  if (brandsError || categoriesError) {
    throw new Error("Public catalog unavailable: brand or category query failed");
  }

  const productRows: JoinedProduct[] = [];
  for (let offset = 0; ; offset += PRODUCT_PAGE_SIZE) {
    const { data, error } = await supabase
      .from("products")
      .select("*, brands(name, slug), categories(name, slug)")
      .eq("is_active", true)
      .neq("availability", "draft")
      .order("display_order")
      .order("created_at", { ascending: false })
      .order("id")
      .range(offset, offset + PRODUCT_PAGE_SIZE - 1);

    if (error || !data) {
      throw new Error("Public catalog unavailable: product query failed");
    }
    productRows.push(...data as JoinedProduct[]);
    if (data.length < PRODUCT_PAGE_SIZE) break;
  }
  if (productRows.length === 0 || !brandRows?.length) {
    throw new Error("Public catalog unavailable: no active products or brands returned");
  }

  const products = productRows.map(mapProduct);
  const counts = new Map<string, number>();
  products.forEach((product) => counts.set(product.house, (counts.get(product.house) ?? 0) + 1));

  return {
    products,
    brands: (brandRows ?? []).map((brand) => ({ ...brand, count: counts.get(brand.slug) ?? 0 })),
    categories: categoryRows ?? [],
  };
}

export async function getPublicProduct(slug: string) {
  const catalog = await getPublicCatalog();
  return catalog.products.find((product) => product.slug === slug);
}
