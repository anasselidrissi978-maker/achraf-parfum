import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { BrandExplorer } from "@/components/home/BrandExplorer";
import { FeaturedHouses } from "@/components/home/FeaturedHouses";
import { HowToOrder } from "@/components/home/HowToOrder";
import { TrustBar } from "@/components/home/TrustBar";
import { ProductGrid } from "@/components/product/ProductCard";
import { IconArrowRight } from "@/components/ui/Icons";
import { products } from "@/lib/catalog";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";

export const metadata = { title: `${SITE.name} — ${SITE.tagline}`, description: SITE.description, alternates: { canonical: "/" } };
const categories = [["Parfums Designer", "/inspirations"], ["Parfums de Niche", "/collections/niche"], ["Dupes Original", "/collections/orientale"], ["Coffrets", "/coffrets"], ["IBRAQ", "/ibraq"]] as const;

export default async function HomePage() {
  const locale = await pageLocale();
  return <>
    <Hero /><TrustBar />
    <FeaturedHouses locale={locale} />
    <BrandExplorer locale={locale} />
    <nav className="border-b border-forest/10 bg-ivory" aria-label="Catégories principales"><ul className="shell flex gap-2 overflow-x-auto py-5 no-scrollbar">{categories.map(([label, href]) => <li key={href} className="shrink-0"><Link href={localePath(locale, href)} className="inline-flex min-h-11 items-center border border-forest/15 bg-white px-5 text-xs font-medium text-forest-deep hover:bg-forest hover:text-cream">{label}</Link></li>)}</ul></nav>
    <section className="section bg-ivory"><div className="shell">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div className="max-w-2xl"><p className="eyebrow">La boutique</p><h2 className="mt-4 text-d3">Choisissez votre parfum, <span className="display-italic text-gold-dark">simplement</span></h2><p className="mt-5 max-w-xl text-base leading-relaxed text-muted">Une photo, un nom, une marque et un bouton pour commander. Besoin d’aide&nbsp;? Nous répondons directement sur WhatsApp.</p></div><Link href={localePath(locale, "/boutique")} className="inline-flex min-h-12 items-center justify-center gap-3 border border-forest/20 px-6 text-xs font-medium uppercase tracking-[0.15em] text-forest hover:bg-forest hover:text-cream">Voir tous les parfums<IconArrowRight width={16} height={16} /></Link></div>
      <ProductGrid products={products.slice(0, 8)} className="mt-12" />
    </div></section>
    <HowToOrder />
  </>;
}
