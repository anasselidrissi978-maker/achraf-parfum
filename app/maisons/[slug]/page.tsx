import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicCatalog } from "@/lib/public-catalog";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";
import { ProductGrid } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/misc";
import { BRAND_ORDER } from "@/lib/brand-order";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await pageLocale();
  const { brands } = await getPublicCatalog();
  const brand = brands.find((item) => item.slug === slug) ?? BRAND_ORDER.find((item) => item.slug === slug);
  if (!brand) return { robots: { index: false } };
  return {
    title: locale === "ar" ? `عطور ${brand.name}` : `Parfums ${brand.name}`,
    description: locale === "ar" ? `تصفح عطور ${brand.name} المتوفرة لدى أشرف بارفان.` : `Découvrez les parfums ${brand.name} actuellement disponibles chez Achraf Parfum au Maroc.`,
  };
}

export default async function HousePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await pageLocale();
  const { products, brands } = await getPublicCatalog();
  const brand = brands.find((item) => item.slug === slug) ?? BRAND_ORDER.find((item) => item.slug === slug);
  if (!brand) notFound();
  const items = products.filter((product) => product.house === slug);
  if (!items.length) return <section className="shell py-20 text-center"><p className="eyebrow">{brand.name}</p><h1 className="mt-4 text-d2">{locale === "ar" ? "المجموعة ستتوفر قريباً" : "Collection bientôt disponible"}</h1><p className="mx-auto mt-5 max-w-md text-sm leading-7 text-muted">{locale === "ar" ? "نعمل على إضافة منتجات هذه العلامة قريباً." : "Nous préparons l’arrivée des produits de cette marque."}</p><Link href={localePath(locale, "/maisons")} className="mt-8 inline-block text-sm font-semibold text-forest underline">{locale === "ar" ? "جميع العلامات" : "Toutes les marques"}</Link></section>;
  return <>
    <div className="shell pt-8"><Breadcrumbs items={[{ label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" }, { label: locale === "ar" ? "العلامات" : "Marques", href: "/maisons" }, { label: brand.name }]} /></div>
    <section className="shell py-12 sm:py-20"><p className="eyebrow">Achraf Parfum</p><h1 className="mt-4 text-d2">{brand.name}</h1><p className="mt-5 text-sm leading-7 text-muted">{locale === "ar" ? `${items.length} عطر متوفر حالياً من هذه العلامة.` : `${items.length} parfum${items.length > 1 ? "s" : ""} actuellement disponible${items.length > 1 ? "s" : ""} de cette marque.`}</p><ProductGrid products={items} className="mt-10" /><Link href={localePath(locale, "/maisons")} className="mt-10 inline-block text-sm font-semibold text-forest underline underline-offset-4">{locale === "ar" ? "جميع العلامات" : "Toutes les marques"}</Link></section>
  </>;
}
