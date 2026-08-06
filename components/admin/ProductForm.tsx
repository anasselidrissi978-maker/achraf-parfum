import Link from "next/link";
import { saveProduct } from "@/app/admin/actions";
import type { Database } from "@/lib/supabase/database.types";
import { inputClass, labelClass, primaryButtonClass, secondaryButtonClass } from "./AdminUI";

type Product = Database["public"]["Tables"]["products"]["Row"];
type Brand = Database["public"]["Tables"]["brands"]["Row"];
type Category = Database["public"]["Tables"]["categories"]["Row"];

export function ProductForm({ product, brands, categories }: { product?: Product; brands: Brand[]; categories: Category[] }) {
  return <form action={saveProduct} className="space-y-6">
    {product && <input type="hidden" name="id" value={product.id} />}
    <input type="hidden" name="current_image" value={product?.image_url ?? ""} />
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <section className="rounded-md border border-stone bg-white p-5 shadow-whisper sm:p-7">
          <h2 className="font-display text-2xl text-forest-deep">Informations</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2"><label className={labelClass} htmlFor="name">Nom du produit *</label><input className={inputClass} id="name" name="name" defaultValue={product?.name} required /></div>
            <div><label className={labelClass} htmlFor="slug">Slug</label><input className={inputClass} id="slug" name="slug" defaultValue={product?.slug} placeholder="Généré automatiquement" /></div>
            <div><label className={labelClass} htmlFor="sku">Référence / SKU</label><input className={inputClass} id="sku" name="sku" defaultValue={product?.sku ?? ""} /></div>
            <div className="sm:col-span-2"><label className={labelClass} htmlFor="description">Description</label><textarea className={`${inputClass} min-h-28 py-3`} id="description" name="description" defaultValue={product?.description ?? ""} /></div>
          </div>
        </section>

        <section className="rounded-md border border-stone bg-white p-5 shadow-whisper sm:p-7">
          <h2 className="font-display text-2xl text-forest-deep">Parfum</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div><label className={labelClass} htmlFor="brand_id">Marque</label><select className={inputClass} id="brand_id" name="brand_id" defaultValue={product?.brand_id ?? ""}><option value="">Aucune marque</option>{brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}</select></div>
            <div><label className={labelClass} htmlFor="category_id">Catégorie</label><select className={inputClass} id="category_id" name="category_id" defaultValue={product?.category_id ?? ""}><option value="">Aucune catégorie</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></div>
            <div><label className={labelClass} htmlFor="gender">Genre</label><select className={inputClass} id="gender" name="gender" defaultValue={product?.gender ?? "unisexe"}><option value="homme">Homme</option><option value="femme">Femme</option><option value="unisexe">Unisexe</option></select></div>
            <div><label className={labelClass} htmlFor="concentration">Concentration</label><input className={inputClass} id="concentration" name="concentration" defaultValue={product?.concentration ?? ""} placeholder="EDP, Extrait…" /></div>
            <div><label className={labelClass} htmlFor="size_ml">Contenance (ml)</label><input className={inputClass} id="size_ml" name="size_ml" type="number" min="1" defaultValue={product?.size_ml ?? ""} /></div>
          </div>
          <div className="mt-5 grid gap-5">
            <div><label className={labelClass} htmlFor="notes_top">Notes de tête</label><input className={inputClass} id="notes_top" name="notes_top" defaultValue={product?.notes_top.join(", ")} placeholder="Bergamote, citron…" /></div>
            <div><label className={labelClass} htmlFor="notes_heart">Notes de cœur</label><input className={inputClass} id="notes_heart" name="notes_heart" defaultValue={product?.notes_heart.join(", ")} placeholder="Rose, jasmin…" /></div>
            <div><label className={labelClass} htmlFor="notes_base">Notes de fond</label><input className={inputClass} id="notes_base" name="notes_base" defaultValue={product?.notes_base.join(", ")} placeholder="Oud, musc…" /></div>
          </div>
        </section>
      </div>

      <div className="space-y-6">
        <section className="rounded-md border border-stone bg-white p-5 shadow-whisper">
          <h2 className="font-display text-2xl text-forest-deep">Image</h2>
          {product?.image_url && <div className="mt-5 aspect-square rounded-sm bg-stone/30 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${JSON.stringify(product.image_url).slice(1, -1)})` }} />}
          <label className={`${labelClass} mt-5`} htmlFor="image">Image principale</label><input className="block w-full text-xs text-muted file:mr-3 file:rounded-sm file:border-0 file:bg-forest-tint file:px-4 file:py-2.5 file:text-xs file:font-medium file:text-forest" id="image" name="image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" />
          <p className="mt-2 text-[11px] text-faint">JPG, PNG, WebP ou AVIF · 5 Mo maximum.</p>
        </section>
        <section className="rounded-md border border-stone bg-white p-5 shadow-whisper">
          <h2 className="font-display text-2xl text-forest-deep">Vente & stock</h2>
          <div className="mt-5 space-y-5">
            <div><label className={labelClass} htmlFor="price">Prix (MAD) *</label><input className={inputClass} id="price" name="price" type="number" min="0" step="0.01" defaultValue={product?.price ?? 0} required /></div>
            <div><label className={labelClass} htmlFor="compare_at_price">Ancien prix (MAD)</label><input className={inputClass} id="compare_at_price" name="compare_at_price" type="number" min="0" step="0.01" defaultValue={product?.compare_at_price ?? ""} /></div>
            <div><label className={labelClass} htmlFor="stock">Stock</label><input className={inputClass} id="stock" name="stock" type="number" min="0" defaultValue={product?.stock ?? 0} /></div>
            <div><label className={labelClass} htmlFor="availability">Disponibilité</label><select className={inputClass} id="availability" name="availability" defaultValue={product?.availability ?? "draft"}><option value="available">Disponible</option><option value="low_stock">Stock faible</option><option value="out_of_stock">Rupture</option><option value="draft">Brouillon</option></select></div>
            <label className="flex items-center gap-3 text-sm text-ink-soft"><input className="size-4 accent-forest" type="checkbox" name="is_active" defaultChecked={product?.is_active ?? true} /> Produit actif</label>
          </div>
        </section>
      </div>
    </div>
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><Link href="/admin/produits" className={secondaryButtonClass}>Annuler</Link><button className={primaryButtonClass}>{product ? "Enregistrer" : "Créer le produit"}</button></div>
  </form>;
}

