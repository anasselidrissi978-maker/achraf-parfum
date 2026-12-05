import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicCatalog } from "@/lib/public-catalog";
import { localePath } from "@/lib/locale";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo";
import { pageLocale } from "@/lib/server-locale";
import { ProductGrid } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/misc";
import { BRAND_ORDER } from "@/lib/brand-order";

export const dynamic = "force-dynamic";

const intros: Record<string, { fr: string; ar: string }> = {
  "gulf-orchid": {
    fr: "Parcourez les parfums Gulf Orchid du catalogue et comparez leurs formats, leurs familles olfactives et les notes renseignées sur chaque fiche.",
    ar: "تصفح عطور Gulf Orchid في المتجر وقارن الأحجام والعائلات العطرية والنوتات المذكورة في بطاقة كل عطر.",
  },
  "riiffs-perfumes": {
    fr: "Découvrez les références Riiffs présentes chez Achraf Parfum. Les fiches détaillent les informations connues pour vous aider à comparer les parfums.",
    ar: "اكتشف عطور Riiffs المدرجة لدى أشرف بارفان. تعرض بطاقات المنتجات المعلومات المتوفرة لتساعدك على المقارنة.",
  },
  "maison-asrar": {
    fr: "Explorez la sélection Maison Asrar et choisissez selon les notes, la concentration et la contenance indiquées pour chaque référence.",
    ar: "استكشف مجموعة Maison Asrar واختر وفق النوتات والتركيز والحجم المذكور لكل عطر.",
  },
  gissah: {
    fr: "Retrouvez les parfums GISSAH du catalogue Achraf Parfum. Comparez les références publiées avant de choisir celle qui vous convient.",
    ar: "تصفح عطور GISSAH المدرجة في متجر أشرف بارفان وقارن بين المنتجات المنشورة قبل الاختيار.",
  },
  nusuk: {
    fr: "Consultez les références NUSUK du catalogue et vérifiez le prix et la disponibilité sur la fiche du produit qui vous intéresse.",
    ar: "اطلع على عطور NUSUK في المتجر وتحقق من السعر والتوفر في بطاقة المنتج الذي يهمك.",
  },
};

function brandDescription(slug: string, name: string, locale: "fr" | "ar") {
  return intros[slug]?.[locale] ?? (locale === "ar"
    ? "تصفح عطور " + name + " المنشورة في متجر أشرف بارفان بالمغرب."
    : "Découvrez les parfums " + name + " publiés chez Achraf Parfum au Maroc.");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await pageLocale();
  const { brands, products } = await getPublicCatalog();
  const brand = brands.find((item) => item.slug === slug) ?? BRAND_ORDER.find((item) => item.slug === slug);
  if (!brand) return { robots: { index: false } };
  const count = products.filter((product) => product.house === slug).length;
  const path = "/maisons/" + slug;
  const title = locale === "ar" ? "عطور " + brand.name + " في المغرب" : "Parfums " + brand.name + " au Maroc";
  return {
    title,
    description: count ? brandDescription(slug, brand.name, locale) : locale === "ar"
      ? "مجموعة " + brand.name + " غير متوفرة حالياً لدى أشرف بارفان."
      : "La collection " + brand.name + " n'est pas disponible actuellement chez Achraf Parfum.",
    robots: count ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: localizedPageUrl(locale, path), languages: localizedAlternates(path) },
    openGraph: { url: localizedPageUrl(locale, path), title },
  };
}

export default async function HousePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await pageLocale();
  const { products, brands } = await getPublicCatalog();
  const brand = brands.find((item) => item.slug === slug) ?? BRAND_ORDER.find((item) => item.slug === slug);
  if (!brand) notFound();
  const items = products.filter((product) => product.house === slug);

  if (!items.length) return (
    <section className="shell py-20 text-center">
      <p className="eyebrow">{brand.name}</p>
      <h1 className="mt-4 text-d2">{locale === "ar" ? "المجموعة غير متوفرة حالياً" : "Collection actuellement indisponible"}</h1>
      <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-muted">
        {locale === "ar" ? "لا توجد منتجات منشورة لهذه العلامة الآن. تصفح العلامات الأخرى في المتجر." : "Aucun produit de cette marque n'est publié actuellement. Parcourez les autres marques du magasin."}
      </p>
      <Link href={localePath(locale, "/maisons")} className="mt-8 inline-block text-sm font-semibold text-forest underline">
        {locale === "ar" ? "جميع العلامات" : "Toutes les marques"}
      </Link>
    </section>
  );

  const genders = [
    { key: "homme", path: "/collections/homme", fr: "Parfums homme", ar: "عطور رجالية" },
    { key: "femme", path: "/collections/femme", fr: "Parfums femme", ar: "عطور نسائية" },
    { key: "mixte", path: "/collections/unisexe", fr: "Parfums mixtes", ar: "عطور للجميع" },
  ].filter((gender) => items.some((product) => product.gender === gender.key));
  const url = localizedPageUrl(locale, "/maisons/" + slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url + "#collection",
    name: locale === "ar" ? "عطور " + brand.name : "Parfums " + brand.name,
    description: brandDescription(slug, brand.name, locale),
    url,
    inLanguage: locale === "ar" ? "ar-MA" : "fr-MA",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.name,
        url: localizedPageUrl(locale, "/parfum/" + product.slug),
      })),
    },
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <div className="shell pt-8"><Breadcrumbs items={[
      { label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" },
      { label: locale === "ar" ? "العلامات" : "Marques", href: "/maisons" },
      { label: brand.name },
    ]} /></div>
    <section className="shell py-12 sm:py-20">
      <p className="eyebrow">Achraf Parfum</p>
      <h1 className="mt-4 text-d2">{brand.name}</h1>
      <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">{brandDescription(slug, brand.name, locale)}</p>
      <p className="mt-3 text-sm text-muted">
        {locale === "ar" ? items.length + " عطر مدرج في المتجر." : items.length + " référence" + (items.length > 1 ? "s" : "") + " au catalogue."}
      </p>
      {slug === "gissah" && <Link href={localePath(locale, "/journal/choisir-parfum-gissah-maroc")} className="mt-4 inline-block text-sm font-semibold text-gold-dark underline underline-offset-4">
        {locale === "ar" ? "دليل اختيار عطر GISSAH" : "Guide pour choisir un parfum GISSAH"}
      </Link>}
      <ProductGrid products={items} className="mt-10" />
      <nav aria-label={locale === "ar" ? "استكشف المجموعة" : "Explorer la collection"} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-forest">
        {genders.map((gender) => (
          <Link key={gender.key} href={localePath(locale, gender.path)} className="underline underline-offset-4">
            {locale === "ar" ? gender.ar : gender.fr}
          </Link>
        ))}
        <Link href={localePath(locale, "/maisons")} className="underline underline-offset-4">
          {locale === "ar" ? "جميع العلامات" : "Toutes les marques"}
        </Link>
        <Link href={localePath(locale, "/contact")} className="underline underline-offset-4">
          {locale === "ar" ? "استشارة حول عطر" : "Demander conseil"}
        </Link>
      </nav>
    </section>
  </>;
}
