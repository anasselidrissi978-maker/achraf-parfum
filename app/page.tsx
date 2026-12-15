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
  const ibraq = products.find((p) => p.house === "ibraq");
  const asrar = products.find((p) => p.house === "maison-asrar");
  const localPicks = ["brazilian-tobacco", "akoya", "rey"]
    .map((slug) => products.find((product) => product.slug === slug && product.status !== "soon"))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const homeFaq = faq.filter((item) => ["types", "choix", "decants", "authenticite", "livraison", "paiement", "erreur", "dommage", "retours", "retour-decant"].includes(item.id));
  return <>
    <Hero locale={locale} products={heroProducts} />
    <TrustBar locale={locale} />
    <Categories locale={locale} products={products} />
    <FeaturedHouses locale={locale} brands={brands} />
    {localPicks.length > 0 && <section className="border-b border-forest/10 bg-ivory py-10 sm:py-12"><div className="shell"><p className="eyebrow">Oulfa · Casablanca</p><h2 className="mt-3 text-d4">{locale === "ar" ? "عطور يمكنكم اكتشافها في أشرف بارفان" : "Des parfums à découvrir chez Achraf Parfum"}</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{locale === "ar" ? "اكتشفوا عطور IBRAQ و GISSAH و Maison Asrar المدرجة في متجرنا. تحققوا من تفاصيل كل عطر وتوفره قبل زيارة متجرنا في أولفا." : "Explorez des références IBRAQ, GISSAH et Maison Asrar publiées dans notre catalogue. Consultez chaque fiche et sa disponibilité avant de venir à la parfumerie à Oulfa."}</p><ul className="mt-6 flex flex-wrap gap-3">{localPicks.map((product) => <li key={product.slug}><Link href={localePath(locale, `/parfum/${product.slug}`)} className="inline-flex min-h-11 items-center border border-forest/15 px-4 text-sm text-forest-deep underline-offset-4 hover:border-gold-dark hover:underline">{product.name} · {product.brandName}</Link></li>)}</ul><nav aria-label={locale === "ar" ? "علامات العطور والمتجر" : "Marques et boutique"} className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-gold-dark"><Link href={localePath(locale, "/ibraq")} className="underline underline-offset-4">{locale === "ar" ? "عطور إبراق IBRAQ" : "Parfums IBRAQ au Maroc"}</Link><Link href={localePath(locale, "/maisons/gissah")} className="underline underline-offset-4">GISSAH</Link><Link href={localePath(locale, "/maisons/maison-asrar")} className="underline underline-offset-4">Maison Asrar</Link><Link href={localePath(locale, "/contact")} className="underline underline-offset-4">{locale === "ar" ? "عنوان المتجر في أولفا" : "Adresse à Oulfa"}</Link></nav></div></section>}
    {(ibraq || asrar) && <section className="bg-forest-deep text-ivory"><div className="shell py-12 sm:py-16"><p className="text-xs uppercase tracking-[0.2em] text-gold-light">{locale === "ar" ? "اكتشفوا مجموعاتنا" : "Deux maisons à découvrir"}</p><h2 className="mt-4 text-d3 text-ivory">{locale === "ar" ? "IBRAQ و Maison Asrar" : "IBRAQ & Maison Asrar"}</h2><div className="mt-8 grid gap-6 md:grid-cols-2">{([{ slug: "ibraq", product: ibraq, label: "IBRAQ" }, { slug: "maison-asrar", product: asrar, label: "Maison Asrar" }]).map(({ slug, product, label }) => product ? <Link key={slug} href={localePath(locale, slug === "ibraq" ? "/ibraq" : `/maisons/${slug}`)} className="group grid grid-cols-[7rem_1fr] items-center gap-5 bg-ivory/10 p-4 transition hover:bg-ivory/20"><div className="relative aspect-square bg-ivory"><Image src={product.images.card} alt={product.name} fill sizes="112px" className="object-contain p-2" /></div><div><p className="text-lg text-gold-light">{label}</p><p className="mt-1 text-sm text-cream/70">{product.name}</p><span className="mt-4 inline-block text-xs uppercase tracking-[0.15em] text-cream underline underline-offset-4">{locale === "ar" ? "اكتشفوا المجموعة" : "Voir la collection"}</span></div></Link> : null)}</div></div></section>}
    {rail.length > 0 && <section className="bg-ivory py-14 sm:py-20"><div className="shell"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">{locale === "ar" ? "المجموعة" : "La sélection"}</p><h2 className="mt-3 text-d3">{locale === "ar" ? "عطور مشتركة" : "Parfums mixtes"}</h2></div><Link href={localePath(locale, "/collections/unisexe")} className="text-sm text-gold-dark underline underline-offset-4">{locale === "ar" ? "كل المنتجات" : "Voir la collection"}</Link></div><ProductRail products={rail} className="mt-8" /></div></section>}
    {grid.length > 0 && <section className="bg-cream/40 py-14 sm:py-20"><div className="shell"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">{locale === "ar" ? "اكتشف" : "À découvrir"}</p><h2 className="mt-3 text-d3">{locale === "ar" ? "المزيد من العطور" : "Encore plus de parfums"}</h2></div><Link href={localePath(locale, "/boutique")} className="text-sm text-gold-dark underline underline-offset-4">{locale === "ar" ? "كل العطور" : "Toute la boutique"}</Link></div><ProductGrid products={grid} className="mt-8" /></div></section>}
    <GoogleReviews locale={locale} />
    <HowToOrder locale={locale} />
    <section className="bg-ivory py-14 sm:py-20"><div className="shell max-w-4xl"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">FAQ</p><h2 className="mt-3 text-d3">{locale === "ar" ? "أسئلة شائعة" : "Vos questions fréquentes"}</h2></div><Link href={localePath(locale, "/faq")} className="text-sm text-gold-dark underline underline-offset-4">{locale === "ar" ? "كل الأسئلة" : "Toutes les réponses"}</Link></div><div className="mt-7"><Accordion items={homeFaq.map((item) => ({ id: item.id, title: locale === "ar" ? item.qAr : item.q, content: <p>{locale === "ar" ? item.aAr : item.a}</p> }))} /></div></div></section>
  </>;
}
