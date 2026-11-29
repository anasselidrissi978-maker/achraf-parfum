import Link from "next/link";
import type { PublicBrand } from "@/lib/public-catalog";
import { localePath, type Locale } from "@/lib/locale";

export function FeaturedHouses({ locale, brands }: { locale: Locale; brands: PublicBrand[] }) {
  const active = brands.filter((brand) => brand.count > 0).sort((a, b) => b.count - a.count).slice(0, 6);
  if (!active.length) return null;
  return <section className="border-y border-forest/10 bg-cream/40 py-12"><div className="shell"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">{locale === "ar" ? "علاماتنا" : "Nos maisons"}</p><h2 className="mt-3 text-d4">{locale === "ar" ? "علامات تجدها في متجرنا" : "Plusieurs maisons, votre choix"}</h2></div><Link href={localePath(locale, "/maisons")} className="text-sm text-gold-dark underline underline-offset-4">{locale === "ar" ? "كل العلامات" : "Toutes les maisons"}</Link></div><ul className="mt-7 flex flex-wrap gap-3">{active.map((brand) => <li key={brand.id}><Link href={localePath(locale, brand.slug === "ibraq" ? "/ibraq" : `/maisons/${brand.slug}`)} className="inline-flex min-h-11 items-center gap-2 border border-forest/15 bg-ivory px-5 text-sm text-forest-deep transition-colors hover:border-gold-dark"><span>{brand.name}</span><span className="text-xs text-muted">{brand.count}</span></Link></li>)}</ul></div></section>;
}
