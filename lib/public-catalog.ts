import { unstable_noStore as noStore } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { Database } from "@/lib/supabase/database.types";
import type { Product } from "@/lib/types";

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

const EMPTY_CATALOG: PublicCatalog = { products: [], brands: [], categories: [] };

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
  const familyLabel = row.olfactory_family?.trim() || row.categories?.name || "";
  const concentrationLabel = row.concentration?.trim() || "Parfum";
  const size = row.size_ml ?? 0;
  const status = row.availability === "draft" || row.availability === "out_of_stock"
    ? "soon"
    : row.availability === "low_stock" ? "low" : "in";

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    house: row.brands?.slug ?? "sans-marque",
    brandName: row.brands?.name ?? "Achraf Parfum",
    category: row.categories?.slug ?? "sans-categorie",
    categoryLabel: row.categories?.name ?? "",
    inspiredBy: null,
    inspiredHouse: null,
    inspiredSlug: null,
    gender: row.gender === "unisexe" ? "mixte" : row.gender,
    family: slugify(familyLabel || "non-classee"),
    familyLabel,
    familyDesc: row.description ?? "",
    notes: { top: row.notes_top, heart: row.notes_heart, base: row.notes_base },
    concentration: slugify(concentrationLabel),
    concentrationLabel,
    size,
    price: Number(row.price),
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
    images: {
  hero: orderedGallery[0] ?? primaryImage,
  card: orderedGallery[1] ?? orderedGallery[0] ?? primaryImage,
  compare: orderedGallery[2] ?? orderedGallery[0] ?? primaryImage,
  },
    gallery: orderedGallery.length ? orderedGallery : [primaryImage],
    description: row.description ?? "",
    descriptionAr: row.description_ar,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
  };
}

export async function getPublicCatalog(): Promise<PublicCatalog> {
  noStore();
  if (!isSupabaseConfigured) return EMPTY_CATALOG;

  const supabase = await createClient();
  const [{ data: productRows, error: productsError }, { data: brandRows }, { data: categoryRows }] = await Promise.all([
    supabase
      .from("products")
      .select("*, brands(name, slug), categories(name, slug)")
      .eq("is_active", true)
      .neq("availability", "draft")
      .order("display_order")
      .order("created_at", { ascending: false }),
    supabase.from("brands").select("id, name, slug, logo_url, display_order").eq("is_active", true).order("display_order").order("name"),
    supabase.from("categories").select("id, name, slug, display_order").eq("is_active", true).order("display_order").order("name"),
  ]);

  if (productsError) return EMPTY_CATALOG;

  const products = (productRows as JoinedProduct[] | null ?? []).map(mapProduct);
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
