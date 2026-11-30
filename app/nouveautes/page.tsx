import type { Metadata } from "next";
import Link from "next/link";
import { getPublicCatalog } from "@/lib/public-catalog";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";
import { ProductGrid } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/misc";

export const metadata: Metadata = {
  title: "Parfums à découvrir — Achraf Parfum",
  description: "Découvrez une sélection de parfums et les marques disponibles chez Achraf Parfum au Maroc.",
};

export default async function NouveautesPage() {
  const locale = await pageLocale();
  const { products } = await getPublicCatalog();
  // Le catalogue ne publie pas de date d'arrivée fiable. Cette URL historique
  // reste accessible avec une sélection réelle, sans affirmer une nouveauté.
  const items = products.slice(0, 12);
  return <>
    <div className="shell pt-8"><Breadcrumbs items={[{ label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" }, { label: locale === "ar" ? "اكتشف" : "À découvrir" }]} /></div>
    <section className="shell py-12 sm:py-20">
      <p className="eyebrow">Achraf Parfum</p>
      <h1 className="mt-4 text-d2">{locale === "ar" ? "عطور لاكتشافها" : "Parfums à découvrir"}</h1>
      <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">{locale === "ar" ? "تصفح مجموعة من العطور المتوفرة حالياً في المتجر." : "Parcourez une sélection de références actuellement présentées dans notre catalogue."}</p>
      {items.length > 0 ? <ProductGrid products={items} className="mt-10" /> : <p className="mt-10 text-muted">{locale === "ar" ? "لا توجد عطور متوفرة حالياً." : "Aucun parfum disponible pour le moment."}</p>}
      <Link href={localePath(locale, "/boutique")} className="mt-10 inline-block text-sm font-semibold text-forest underline underline-offset-4">{locale === "ar" ? "كل العطور" : "Voir toute la boutique"}</Link>
    </section>
  </>;
}
