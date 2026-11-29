import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { Categories } from "@/components/home/Categories";
import { FeaturedHouses } from "@/components/home/FeaturedHouses";
import { GoogleReviews } from "@/components/home/GoogleReviews";
import { HowToOrder } from "@/components/home/HowToOrder";
import { ProductGrid } from "@/components/product/ProductCard";
import { ProductRail } from "@/components/product/ProductRail";
import { Accordion } from "@/components/ui/Accordion";
import { getPublicCatalog } from "@/lib/public-catalog";
import { faq } from "@/lib/data/faq";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";

export default async function HomePage() {
  const locale = await pageLocale();
  const { products, brands } = await getPublicCatalog();
  const heroProducts = [...new Map(products.map((product) => [product.house, product])).values()].slice(0, 3);
  const rail = products.filter((product) => product.gender === "mixte").slice(0, 8);
  const grid = products.filter((product) => !rail.some((item) => item.slug === product.slug)).slice(0, 8);
  const collectionHero = rail[0] ?? products[0];
  const homeFaq = faq.filter((item) => ["types", "choix", "decants", "authenticite", "livraison", "paiement", "erreur", "dommage", "retours", "retour-decant"].includes(item.id));
  return <>
    <Hero locale={locale} products={heroProducts} />
    <TrustBar locale={locale} />
    <Categories locale={locale} products={products} />
    <FeaturedHouses locale={locale} brands={brands} />
    {collectionHero && <section className="bg-forest-deep text-ivory"><div className="shell grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-2"><div><p className="text-xs uppercase tracking-[0.2em] text-gold-light">{locale === "ar" ? "مجموعة من المتجر" : "Une collection à découvrir"}</p><h2 className="mt-4 text-d3 text-ivory">{locale === "ar" ? "عطور للجميع" : "Des parfums sans frontières"}</h2><p className="mt-4 max-w-lg text-sm leading-7 text-cream/75">{locale === "ar" ? "تصفح عطورنا المشتركة من العلامات المتوفرة في المتجر." : "Explorez les parfums mixtes réellement disponibles chez Achraf Parfum, de plusieurs maisons et pour toutes les envies."}</p><Link href={localePath(locale, "/collections/unisexe")} className="mt-6 inline-flex min-h-11 items-center border border-gold-light px-5 text-xs uppercase tracking-[0.13em] text-gold-light hover:bg-gold-light hover:text-forest-deep">{locale === "ar" ? "اكتشف المجموعة" : "Voir la collection"}</Link></div><Link href={localePath(locale, `/parfum/${collectionHero.slug}`)} className="relative block aspect-[4/3] max-h-[23rem] overflow-hidden bg-ivory"><Image src={collectionHero.images.card} alt={collectionHero.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-6" /></Link></div></section>}
    {rail.length > 0 && <section className="bg-ivory py-14 sm:py-20"><div className="shell"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">{locale === "ar" ? "المجموعة" : "La sélection"}</p><h2 className="mt-3 text-d3">{locale === "ar" ? "عطور مشتركة" : "Parfums mixtes"}</h2></div><Link href={localePath(locale, "/collections/unisexe")} className="text-sm text-gold-dark underline underline-offset-4">{locale === "ar" ? "كل المنتجات" : "Voir la collection"}</Link></div><ProductRail products={rail} className="mt-8" /></div></section>}
    {grid.length > 0 && <section className="bg-cream/40 py-14 sm:py-20"><div className="shell"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">{locale === "ar" ? "اكتشف" : "À découvrir"}</p><h2 className="mt-3 text-d3">{locale === "ar" ? "المزيد من العطور" : "Encore plus de parfums"}</h2></div><Link href={localePath(locale, "/boutique")} className="text-sm text-gold-dark underline underline-offset-4">{locale === "ar" ? "كل العطور" : "Toute la boutique"}</Link></div><ProductGrid products={grid} className="mt-8" /></div></section>}
    <GoogleReviews locale={locale} />
    <HowToOrder locale={locale} />
    <section className="bg-ivory py-14 sm:py-20"><div className="shell max-w-4xl"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">FAQ</p><h2 className="mt-3 text-d3">{locale === "ar" ? "أسئلة شائعة" : "Vos questions fréquentes"}</h2></div><Link href={localePath(locale, "/faq")} className="text-sm text-gold-dark underline underline-offset-4">{locale === "ar" ? "كل الأسئلة" : "Toutes les réponses"}</Link></div><div className="mt-7"><Accordion items={homeFaq.map((item) => ({ id: item.id, title: locale === "ar" ? item.qAr : item.q, content: <p>{locale === "ar" ? item.aAr : item.a}</p> }))} /></div></div></section>
  </>;
}
