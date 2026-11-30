import type { Metadata } from "next";
import Link from "next/link";
import { getPublicCatalog } from "@/lib/public-catalog";
import { localePath } from "@/lib/locale";
import { localizedPageUrl } from "@/lib/seo";
import { pageLocale } from "@/lib/server-locale";
import { IconArrowRight } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";
import { orderedBrands } from "@/lib/brand-order";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await pageLocale();
  return locale === "ar"
    ? {
        title: "علامات العطور المتوفرة",
        description: "اكتشف علامات العطور المتوفرة حاليًا لدى أشرف بارفان وتصفح عطور كل علامة.",
      }
    : {
        title: "Nos marques de parfum",
        description: "Découvrez les marques de parfum actuellement disponibles chez Achraf Parfum et leurs références livrées partout au Maroc.",
      };
}

export default async function MaisonsPage() {
  const locale = await pageLocale();
  const { brands } = await getPublicCatalog();
  const ordered = orderedBrands(brands);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: locale === "ar" ? "علامات العطور — أشرف بارفان" : "Nos marques — Achraf Parfum",
    url: localizedPageUrl(locale, "/maisons"),
    numberOfItems: ordered.length,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="border-y border-gold/15 bg-forest-deep py-8 sm:py-10 lg:py-14">
        <div className="shell">
          <Breadcrumbs
            tone="light"
            items={[
              { label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" },
              { label: locale === "ar" ? "العلامات" : "Marques" },
            ]}
          />
          <div className="mt-8 text-center">
            <p className="eyebrow text-gold-light">
              {locale === "ar" ? "تواقيع مختارة" : "Signatures sélectionnées"}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.7rem,6vw,5rem)] font-light text-ivory">
              {locale === "ar" ? "علاماتنا" : "Nos marques"}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-cream/65 sm:text-base">
                {locale === "ar" ? "تصفح جميع علاماتنا، واكتشف المنتجات المتوفرة أو المجموعات القادمة." : "Parcourez toutes nos marques et découvrez les produits disponibles ou les collections à venir."}
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        {ordered.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ordered.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={localePath(locale, brand.slug === "ibraq" ? "/ibraq" : `/maisons/${brand.slug}`)}
                  className="group flex min-h-52 flex-col justify-between border border-forest/12 bg-cream/35 p-7 transition-colors duration-300 hover:border-gold hover:bg-cream sm:p-9"
                >
                  <span className="text-2xs uppercase tracking-[0.18em] text-gold-dark">
                    {locale === "ar" ? "علامة عطور" : "Maison de parfum"}
                  </span>
                  <span className="mt-7 font-display text-3xl text-forest-deep">{brand.name}</span>
                  <span className="mt-6 flex items-center justify-between text-sm text-muted">
                    <span>
                    {brand.count > 0 ? `${brand.count} ${locale === "ar" ? "عطر" : `parfum${brand.count > 1 ? "s" : ""}`}` : (locale === "ar" ? "قريباً" : "Bientôt disponible")}
                    </span>
                    <IconArrowRight width={19} height={19} className="text-gold-dark transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-auto max-w-xl border border-forest/12 bg-cream/35 p-8 text-center">
            <p className="text-base text-muted">
              {locale === "ar" ? "لا توجد علامات متوفرة حاليًا." : "Aucune marque disponible pour le moment."}
            </p>
            <Link href={localePath(locale, "/boutique")} className="mt-5 inline-block text-sm font-semibold text-forest underline">
              {locale === "ar" ? "زيارة المتجر" : "Voir la boutique"}
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
