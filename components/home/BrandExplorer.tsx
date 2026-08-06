import Link from "next/link";
import { designers, products } from "@/lib/catalog";
import { localePath, type Locale } from "@/lib/locale";

export function BrandExplorer({ locale }: { locale: Locale }) {
  const brands = designers
    .map((designer) => ({ ...designer, count: products.filter((product) => product.inspiredSlug === designer.slug).length }))
    .filter((designer) => designer.count > 0)
    .sort((a, b) => a.name.localeCompare(b.name, locale === "ar" ? "ar" : "fr"));

  return (
    <section className="bg-ivory py-14 sm:py-18" aria-labelledby="brands-title">
      <div className="shell">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">{locale === "ar" ? "اكتشف" : "Explorer"}</p>
            <h2 id="brands-title" className="mt-3 text-d4 text-forest-deep">{locale === "ar" ? "العلامات التجارية" : "Marques"}</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">{locale === "ar" ? "اختر علامة لعرض العطور المرتبطة بها فقط." : "Choisissez une marque pour afficher uniquement les parfums associés."}</p>
        </div>
        <ul className="mt-9 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {brands.map((brand) => (
            <li key={brand.slug}>
              <Link href={localePath(locale, `/boutique?createur=${encodeURIComponent(brand.slug)}`)} className="group flex min-h-24 flex-col justify-between rounded-sm border border-forest/12 bg-white px-4 py-4 shadow-whisper transition-all duration-500 hover:-translate-y-0.5 hover:border-gold/55 hover:shadow-soft sm:min-h-28 sm:px-5">
                <span className="font-display text-lg leading-tight text-forest-deep transition-colors group-hover:text-gold-dark sm:text-xl">{brand.name}</span>
                <span className="mt-4 flex items-center justify-between text-[0.58rem] uppercase tracking-[0.14em] text-muted"><span>{brand.count} {locale === "ar" ? "عطر" : brand.count > 1 ? "parfums" : "parfum"}</span><span className="text-gold-dark">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

