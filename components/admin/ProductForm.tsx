"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveProduct, type SaveProductState } from "@/app/admin/actions";
import type { Database } from "@/lib/supabase/database.types";
import { inputClass, labelClass, primaryButtonClass, secondaryButtonClass } from "./AdminUI";

type Product = Database["public"]["Tables"]["products"]["Row"];
type Brand = Database["public"]["Tables"]["brands"]["Row"];
type Category = Database["public"]["Tables"]["categories"]["Row"];

// Un fichier "use server" ne peut exporter que des fonctions async : la
// valeur initiale de l'état du formulaire vit donc ici, côté client, pas
// dans app/admin/actions.ts.
const SAVE_PRODUCT_INITIAL_STATE: SaveProductState = { error: null };

function SubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button className={primaryButtonClass} disabled={pending} aria-busy={pending}>
      {pending ? "Enregistrement…" : isEdit ? "Enregistrer les modifications" : "Créer le produit"}
    </button>
  );
}

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return <section className="rounded-md border border-stone bg-cream/35 p-5 shadow-whisper sm:p-7">
    <div className="border-b border-gold/20 pb-4"><h2 className="font-display text-[1.65rem] text-forest-deep">{title}</h2>{hint && <p className="mt-1 text-xs text-muted">{hint}</p>}</div>
    <div className="mt-6">{children}</div>
  </section>;
}

export function ProductForm({ product, brands, categories }: { product?: Product; brands: Brand[]; categories: Category[] }) {
  const [state, formAction] = useActionState(saveProduct, SAVE_PRODUCT_INITIAL_STATE);

  return <form action={formAction} className="space-y-6">
    {product && <input type="hidden" name="id" value={product.id} />}
    <input type="hidden" name="current_image" value={product?.image_url ?? ""} />
    <input type="hidden" name="current_gallery" value={product?.gallery.join(",") ?? ""} />

    {state.error && (
      <div role="alert" className="rounded-md border border-danger/30 bg-danger/8 px-4 py-3.5 text-sm text-danger">
        <p className="font-medium">L’enregistrement a échoué</p>
        <p className="mt-1">{state.error}</p>
      </div>
    )}

    <div className="grid gap-6 2xl:grid-cols-[minmax(0,1fr)_390px]">
      <div className="space-y-6">
        <Section title="Identité du parfum" hint="Informations présentées sur la fiche publique.">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2"><label className={labelClass} htmlFor="name">Nom du produit *</label><input className={inputClass} id="name" name="name" defaultValue={product?.name} required /></div>
            <div><label className={labelClass} htmlFor="slug">Slug</label><input className={inputClass} id="slug" name="slug" defaultValue={product?.slug} placeholder="Généré automatiquement" /></div>
            <div><label className={labelClass} htmlFor="sku">Référence / SKU</label><input className={inputClass} id="sku" name="sku" defaultValue={product?.sku ?? ""} /></div>
            <div className="sm:col-span-2"><label className={labelClass} htmlFor="description">Description française</label><textarea className={`${inputClass} min-h-32 py-3`} id="description" name="description" defaultValue={product?.description ?? ""} /></div>
            <div className="sm:col-span-2"><label className={labelClass} htmlFor="description_ar">Description arabe</label><textarea className={`${inputClass} min-h-32 py-3 text-right`} dir="rtl" id="description_ar" name="description_ar" defaultValue={product?.description_ar ?? ""} /></div>
          </div>
        </Section>

        <Section title="Univers olfactif" hint="Classement et pyramide olfactive du produit.">
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className={labelClass} htmlFor="brand_id">Marque *</label><select className={inputClass} id="brand_id" name="brand_id" defaultValue={product?.brand_id ?? ""} required><option value="">Sélectionner une marque</option>{brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}</select><p className="mt-1 text-[11px] text-muted">La collection est déterminée automatiquement par cette marque.</p></div>
            <div><label className={labelClass} htmlFor="category_id">Catégorie</label><select className={inputClass} id="category_id" name="category_id" defaultValue={product?.category_id ?? ""}><option value="">Aucune catégorie</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></div>
            <div><label className={labelClass} htmlFor="gender">Genre</label><select className={inputClass} id="gender" name="gender" defaultValue={product?.gender ?? "unisexe"}><option value="homme">Homme</option><option value="femme">Femme</option><option value="unisexe">Mixte</option></select></div>
            <div><label className={labelClass} htmlFor="concentration">Concentration</label><input className={inputClass} id="concentration" name="concentration" defaultValue={product?.concentration ?? ""} placeholder="EDP, Extrait…" /></div>
            <div><label className={labelClass} htmlFor="size_ml">Contenance (ml)</label><input className={inputClass} id="size_ml" name="size_ml" type="number" min="1" defaultValue={product?.size_ml ?? ""} /></div>
          </div>
          <div className="mt-5 grid gap-5">
            <div><label className={labelClass} htmlFor="notes_top">Notes de tête</label><input className={inputClass} id="notes_top" name="notes_top" defaultValue={product?.notes_top.join(", ")} placeholder="Bergamote, citron…" /></div>
            <div><label className={labelClass} htmlFor="notes_heart">Notes de cœur</label><input className={inputClass} id="notes_heart" name="notes_heart" defaultValue={product?.notes_heart.join(", ")} placeholder="Rose, jasmin…" /></div>
            <div><label className={labelClass} htmlFor="notes_base">Notes de fond</label><input className={inputClass} id="notes_base" name="notes_base" defaultValue={product?.notes_base.join(", ")} placeholder="Oud, musc…" /></div>
          </div>
        </Section>

        <Section title="Référencement" hint="Métadonnées utilisées par les moteurs de recherche.">
          <div className="grid gap-5">
            <div><label className={labelClass} htmlFor="seo_title">SEO Title</label><input className={inputClass} id="seo_title" name="seo_title" maxLength={60} defaultValue={product?.seo_title ?? ""} /></div>
            <div><label className={labelClass} htmlFor="seo_description">SEO Description</label><textarea className={`${inputClass} min-h-24 py-3`} id="seo_description" name="seo_description" maxLength={160} defaultValue={product?.seo_description ?? ""} /></div>
          </div>
        </Section>
      </div>

      <div className="space-y-6">
        <Section title="Visuels">
          {product?.image_url && (
            // Pas de ratio imposé : l'aperçu garde les proportions réelles
            // de l'image (carrée, portrait ou paysage), juste bornée en
            // hauteur pour rester lisible dans la colonne.
            <div className="flex max-h-[420px] items-center justify-center overflow-hidden rounded-sm border border-stone bg-white p-2">
              <Image
                src={product.image_url}
                alt=""
                width={800}
                height={1000}
                sizes="390px"
                className="h-auto max-h-[400px] w-auto max-w-full object-contain"
              />
            </div>
          )}
          <label className={`${labelClass} mt-5`} htmlFor="image">Image principale</label><input className="block w-full text-xs text-muted file:mr-3 file:rounded-sm file:border-0 file:bg-forest-tint file:px-4 file:py-2.5 file:text-xs file:font-medium file:text-forest" id="image" name="image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" />
          <label className={`${labelClass} mt-5`} htmlFor="gallery">Galerie</label><input className="block w-full text-xs text-muted file:mr-3 file:rounded-sm file:border-0 file:bg-forest-tint file:px-4 file:py-2.5 file:text-xs file:font-medium file:text-forest" id="gallery" name="gallery" type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" />
          <p className="mt-2 text-[11px] leading-5 text-faint">JPG, PNG, WebP ou AVIF · 5 Mo maximum par image. {product?.gallery.length ? `${product.gallery.length} image(s) déjà enregistrée(s).` : ""}</p>
        </Section>

        <Section title="Vente & stock">
          <div className="space-y-5">
            <div><label className={labelClass} htmlFor="price">Prix (MAD) *</label><input className={inputClass} id="price" name="price" type="number" min="0" step="0.01" defaultValue={product?.price ?? 0} required /></div>
            <div><label className={labelClass} htmlFor="compare_at_price">Prix avant promotion</label><input className={inputClass} id="compare_at_price" name="compare_at_price" type="number" min="0" step="0.01" defaultValue={product?.compare_at_price ?? ""} /></div>
            <div className="grid grid-cols-2 gap-4"><div><label className={labelClass} htmlFor="stock">Stock actuel</label><input className={inputClass} id="stock" name="stock" type="number" min="0" defaultValue={product?.stock ?? 0} /></div><div><label className={labelClass} htmlFor="low_stock_threshold">Seuil d’alerte</label><input className={inputClass} id="low_stock_threshold" name="low_stock_threshold" type="number" min="0" defaultValue={product?.low_stock_threshold ?? 5} /></div></div>
            <div><label className={labelClass} htmlFor="availability">Disponibilité</label><select className={inputClass} id="availability" name="availability" defaultValue={product?.availability ?? "available"}><option value="available">Disponible</option><option value="low_stock">Stock faible</option><option value="out_of_stock">Rupture</option><option value="draft">Brouillon</option></select></div>
          </div>
        </Section>

        <Section title="Publication">
          <div className="space-y-4">
            <label className="flex items-center justify-between gap-3 text-sm text-ink-soft"><span>Disponible sur le site</span><input className="size-4 accent-forest" type="checkbox" name="is_active" defaultChecked={product?.is_active ?? true} /></label>
            <label className="flex items-center justify-between gap-3 text-sm text-ink-soft"><span>Mis en avant</span><input className="size-4 accent-forest" type="checkbox" name="is_featured" defaultChecked={product?.is_featured ?? false} /></label>
            <div><label className={labelClass} htmlFor="display_order">Ordre d’affichage</label><input className={inputClass} id="display_order" name="display_order" type="number" min="0" defaultValue={product?.display_order ?? 0} /></div>
          </div>
        </Section>
      </div>
    </div>
    {state.error && (
      <div role="alert" className="rounded-md border border-danger/30 bg-danger/8 px-4 py-3.5 text-sm text-danger">
        <p className="font-medium">L’enregistrement a échoué</p>
        <p className="mt-1">{state.error}</p>
      </div>
    )}
    <div className="sticky bottom-4 z-10 flex flex-col-reverse gap-3 rounded-md border border-gold/20 bg-ivory/95 p-4 shadow-lift backdrop-blur-md sm:flex-row sm:justify-end"><Link href="/admin/produits" className={secondaryButtonClass}>Annuler</Link><SubmitButton isEdit={!!product} /></div>
  </form>;
}
