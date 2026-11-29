import Link from "next/link";
import type { PublicBrand } from "@/lib/public-catalog";
import { localePath, type Locale } from "@/lib/locale";
import { orderedBrands } from "@/lib/brand-order";

export function FeaturedHouses({ locale, brands }: { locale: Locale; brands: PublicBrand[] }) {
  const ordered = orderedBrands(brands);
  return <section className="border-y border-forest/10 bg-cream/40 py-10 sm:py-12"><div className="shell"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">{locale === "ar" ? "علاماتنا" : "Nos marques"}</p><h2 className="mt-3 text-d4">{locale === "ar" ? "اكتشفوا كل علاماتنا" : "Découvrez nos marques"}</h2></div><Link href={localePath(locale, "/maisons")} className="text-sm text-gold-dark underline underline-offset-4">{locale === "ar" ? "كل العلامات" : "Toutes les marques"}</Link></div><ul className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">{ordered.map((brand) => <li key={brand.slug}><Link href={localePath(locale, brand.slug === "ibraq" ? "/ibraq" : `/maisons/${brand.slug}`)} className="group flex min-h-16 items-center justify-between gap-2 border border-forest/15 bg-ivory px-3.5 py-3 text-sm text-forest-deep transition-colors hover:border-gold-dark hover:bg-cream"><span>{brand.name}</span><span className="text-xs text-muted">{brand.count}</span></Link></li>)}</ul></div></section>;
}
