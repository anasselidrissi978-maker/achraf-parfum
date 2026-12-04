import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { collections, getCollection } from "@/lib/catalog";
import { getPublicCatalog } from "@/lib/public-catalog";
import { COLLECTION_COVER } from "@/lib/covers";
import { localePath } from "@/lib/locale";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { pageLocale } from "@/lib/server-locale";
import { formatPrice } from "@/lib/utils";
import { ProductGrid } from "@/components/product/ProductCard";
import { ShopClient } from "@/components/shop/ShopClient";
import { Breadcrumbs } from "@/components/ui/misc";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export const dynamic = "force-dynamic";

const arabicCollections: Record<string, { title: string; kicker: string; description: string }> = {
  homme: { title: "عطور رجالية", kicker: "له", description: "تصفح العطور المصنفة للرجال وقارن العلامات والنوتات والأحجام المذكورة في بطاقات المنتجات." },
  femme: { title: "عطور نسائية", kicker: "لها", description: "استكشف العطور المصنفة للنساء واختر وفق النوتات والسعة والتركيز الموضح لكل عطر." },
  unisexe: { title: "عطور للجميع", kicker: "لكل الأذواق", description: "اكتشف العطور المصنفة للجميع وقارن بين الروائح والتفاصيل المتاحة في المتجر." },
  orientale: { title: "عطور شرقية", kicker: "اكتشف المجموعة", description: "قارن العطور الشرقية المنشورة في المتجر من خلال النوتات والعائلة العطرية المسجلة لكل منتج." },
  niche: { title: "عطور نادرة", kicker: "اكتشف المجموعة", description: "تصفح هذه المجموعة وقارن معلومات كل عطر قبل الطلب." },
  luxe: { title: "مستخلصات العطور", kicker: "اكتشف المجموعة", description: "تصفح العطور المصنفة كمستخلصات وراجع الحجم والنوتات والسعر في بطاقة كل منتج." },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  const { products } = await getPublicCatalog();
  const n = products.filter(c.filter).length;
  const locale = await pageLocale();
  const labels: Record<string, { fr: string; ar: string }> = {
    homme: { fr: "Parfums homme", ar: "عطور رجالية" },
    femme: { fr: "Parfums femme", ar: "عطور نسائية" },
    unisexe: { fr: "Parfums mixtes", ar: "عطور للجميع" },
    orientale: { fr: "Parfums orientaux", ar: "عطور شرقية" },
    niche: { fr: "Parfums de niche", ar: "عطور نادرة" },
    luxe: { fr: "Extraits de parfum", ar: "مستخلصات العطور" },
  };
  const label = labels[slug]?.[locale] ?? c.title;
  return {
    title: locale === "ar" ? label + " في المغرب" : label + " au Maroc",
    description: locale === "ar"
      ? "تصفح " + n + " عطراً في مجموعة " + label + " لدى أشرف بارفان. راجع بطاقة كل عطر لمعرفة السعر والتوفر."
      : "Découvrez " + n + " parfums dans la collection " + label + " chez Achraf Parfum. Consultez les fiches pour les prix et disponibilités.",
    alternates: {
      canonical: localizedPageUrl(locale, "/collections/" + slug),
      languages: localizedAlternates("/collections/" + slug),
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await pageLocale();
  const c = getCollection(slug);
  if (!c) notFound();

  const { products } = await getPublicCatalog();
  const items = products.filter(c.filter);
  if (items.length === 0) redirect(localePath(locale, "/collections"));
  const priced = items.filter((product) => product.price > 0);
  const min = priced.length ? Math.min(...priced.map((product) => product.price)) : 0;
  const others = collections.filter((x) => x.slug !== slug);
  const copy = locale === "ar"
    ? arabicCollections[slug] ?? { title: c.title, kicker: "مجموعة العطور", description: "تصفح العطور المتاحة في هذه المجموعة." }
    : { title: c.title.replace("Collection ", ""), kicker: c.kicker, description: c.longDescription };

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: copy.title,
    description: copy.description,
    url: localizedPageUrl(locale, "/collections/" + c.slug),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* En-tête */}
      <section className="relative overflow-hidden" style={{ background: c.tone }}>
        <Image
          src={COLLECTION_COVER[c.slug]}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-32"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${c.tone} 5%, ${c.tone}dd 40%, ${c.tone}66)`,
          }}
        />

        <div className="shell relative pb-16 pt-10 lg:pb-24 lg:pt-14">
          <Breadcrumbs
            tone="light"
            items={[
              { label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" },
              { label: locale === "ar" ? "المجموعات" : "Collections", href: "/collections" },
              { label: copy.title },
            ]}
          />

          <div className="mt-12">
            <p className="eyebrow text-gold-light">{copy.kicker}</p>
            <h1 className="mt-4 max-w-3xl text-d1 leading-[0.95] text-cream">
              {copy.title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream/68">
              {copy.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-3 text-2xs uppercase tracking-[0.18em] text-cream/45">
              <span>{items.length} {locale === "ar" ? "عطر" : "parfums"}</span>
              <span className="text-gold">◆</span>
              {PRICES_PUBLISHED && priced.length > 0 && (
                <>
                  <span>{locale === "ar" ? "ابتداءً من" : "dès"} {formatPrice(min, locale)}</span>
                  <span className="text-gold">◆</span>
                </>
              )}
              <span>
                {new Set(items.map((p) => p.house)).size} {locale === "ar" ? "علامات" : "maisons"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      {/* Le fallback est rendu dans le HTML statique — les produits restent indexables. */}
      <Suspense
        fallback={
          <div className="shell py-16">
            <ProductGrid products={items.slice(0, 16)} priorityCount={4} />
          </div>
        }
      >
        <ShopClient allProducts={items} locale={locale} />
      </Suspense>

      {/* Autres collections */}
      <section className="border-t border-forest/10 bg-cream/45 py-16">
        <div className="shell">
          <p className="eyebrow">{locale === "ar" ? "تابع التصفح" : "Poursuivre"}</p>
          <h2 className="mt-3 text-d4">{locale === "ar" ? "مجموعات أخرى" : "Les autres collections"}</h2>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={localePath(locale, `/collections/${o.slug}`)}
                  className="inline-flex h-10 items-center rounded-pill border border-forest/15 px-5 text-sm text-ink-soft transition-colors duration-400 hover:border-forest hover:bg-forest hover:text-cream"
                >
                  {locale === "ar" ? arabicCollections[o.slug]?.title ?? o.title : o.title.replace("Collection ", "")}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
