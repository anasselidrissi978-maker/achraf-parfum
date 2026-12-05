import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicProduct, getPublicCatalog } from "@/lib/public-catalog";
import { brandPath } from "@/lib/brand-path";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { genderLabel } from "@/lib/utils";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo";
import { productMetaDescription, productSeoTitle, productVisibleDescription } from "@/lib/product-seo";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { BuyBox } from "@/components/product/BuyBox";
import { Gallery } from "@/components/product/Gallery";
import { ScentNotes } from "@/components/product/ScentNotes";
import { ProductGrid } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/misc";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublicProduct(slug);
  if (!product) return {};
  const locale = await pageLocale();
  const url = localizedPageUrl(locale, `/parfum/${product.slug}`);
  const title = productSeoTitle(product, locale);
  const description = productMetaDescription(product, locale);

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: localizedAlternates(`/parfum/${product.slug}`),
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      images: product.images.hero !== "/img/product-placeholder.svg"
        ? [{ url: product.images.hero, alt: `${product.name} par ${product.brandName}` }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function ProductSpecs({ product, locale }: { product: Awaited<ReturnType<typeof getPublicProduct>>; locale: "fr" | "ar" }) {
  if (!product) return null;
  // Seules les informations connues sont affichées : rien n'est déduit ni complété.
  const specs = [
    product.concentrationLabel ? { label: locale === "ar" ? "التركيز" : "Concentration", value: product.concentrationLabel } : null,
    product.size ? { label: locale === "ar" ? "الحجم" : "Contenance", value: locale === "ar" ? `${product.size} مل` : `${product.size} ml` } : null,
    product.familyLabel ? { label: locale === "ar" ? "العائلة العطرية" : "Famille olfactive", value: product.familyLabel } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  if (!specs.length) return null;

  return (
    <div className="mt-8">
      <h2 className="text-2xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
        {locale === "ar" ? "الخصائص" : "Caractéristiques"}
      </h2>
      <dl className="mt-5 divide-y divide-forest/8">
        {specs.map((s) => (
          <div key={s.label} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-muted">{s.label}</dt>
            <dd className="font-medium text-forest-deep text-right">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ProductFaq({ product, locale }: { product: Awaited<ReturnType<typeof getPublicProduct>>; locale: "fr" | "ar" }) {
  if (!product) return null;
  const allNotes = [
    ...(product.notes.top ?? []),
    ...(product.notes.heart ?? []),
    ...(product.notes.base ?? []),
  ];
  // Pas de question sur les notes si la pyramide n'est pas renseignée.
  const faqs = [
    ...(allNotes.length
      ? [{
          q: locale === "ar" ? `ما هي النوتات العطرية لـ ${product.name}؟` : `Quelles sont les notes olfactives de ${product.name} ?`,
          a: locale === "ar"
            ? `النوتات المسجلة لـ ${product.name}: ${allNotes.join("، ")}.`
            : `Les notes renseignées pour ${product.name} sont : ${allNotes.join(", ")}.`,
        }]
      : []),
    {
      q: locale === "ar" ? `هل يمكن توصيل ${product.name} في المغرب؟` : `${product.name} est-il livré au Maroc ?`,
      a: locale === "ar"
        ? `يوفر Achraf Parfum توصيل ${product.name} في جميع أنحاء المغرب مع الدفع عند الاستلام.`
        : `Achraf Parfum livre ${product.name} partout au Maroc avec paiement à la livraison.`,
    },
  ];

  return (
    <section className="mt-16 border-t border-forest/10 pt-10">
      <h2 className="font-display text-2xl font-normal text-forest-deep">
        {locale === "ar" ? "الأسئلة الشائعة" : "Questions fréquentes"}
      </h2>
      <div className="mt-6 space-y-5">
        {faqs.map((faq) => (
          <details key={faq.q} className="group rounded-lg border border-forest/10 bg-cream/40">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-forest-deep">
              {faq.q}
              <span className="shrink-0 text-gold-dark transition-transform duration-200 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="border-t border-forest/8 px-5 py-4 text-sm leading-relaxed text-muted">
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await pageLocale();
  const [product, { products: allProducts }] = await Promise.all([
    getPublicProduct(slug),
    getPublicCatalog(),
  ]);
  if (!product) notFound();

  const productUrl = localizedPageUrl(locale, `/parfum/${product.slug}`);
  const description = productVisibleDescription(product, locale);
  const brandHref = brandPath(product.house);
  const collectionHref = product.gender === "mixte" ? "/collections/unisexe" : "/collections/" + product.gender;
  const arabicHouse = ["ibraq", "maison-asrar", "riiffs-perfumes", "gissah", "gulf-orchid", "nusuk"].includes(product.house);
  const availability =
    product.status === "in"
      ? "https://schema.org/InStock"
      : product.status === "low"
        ? "https://schema.org/LimitedAvailability"
        : "https://schema.org/OutOfStock";

  // Produits similaires : même marque ou même catégorie, max 4
  const related = allProducts
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.house === product.house || p.gender === product.gender),
    )
    .sort((a, b) => Number(b.house === product.house) - Number(a.house === product.house))
    .slice(0, 4);

  const allNotes = [
    ...(product.notes.top ?? []),
    ...(product.notes.heart ?? []),
    ...(product.notes.base ?? []),
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    description,
    sku: product.slug,
    url: productUrl,
    ...(product.images.hero !== "/img/product-placeholder.svg"
      ? { image: [product.images.hero] }
      : {}),
    ...(product.brandName ? { brand: { "@type": "Brand", name: product.brandName } } : {}),
    category: locale === "ar"
      ? `عطر ${genderLabel(product.gender, locale)}`
      : `Parfum ${genderLabel(product.gender).toLowerCase()}`,
    additionalProperty: [
      ...(product.concentrationLabel ? [{ "@type": "PropertyValue", name: "Concentration", value: product.concentrationLabel }] : []),
      ...(product.size ? [{ "@type": "PropertyValue", name: "Contenance", value: `${product.size} ml` }] : []),
      ...allNotes.map((note) => ({ "@type": "PropertyValue", name: "Note olfactive", value: note })),
    ],
    ...(PRICES_PUBLISHED && product.price > 0
      ? {
          offers: {
            "@type": "Offer",
            url: productUrl,
            priceCurrency: "MAD",
            price: product.price,
            availability,
            itemCondition: "https://schema.org/NewCondition",
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: "MA",
              returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
              merchantReturnDays: 2,
              returnMethod: "https://schema.org/ReturnByMail",
              returnFees: "https://schema.org/FreeReturn",
              merchantReturnLink: `${SITE.url}${localePath(locale, "/politiques/retours")}`,
            },
            shippingDetails: [
              {
                "@type": "OfferShippingDetails",
                shippingRate: { "@type": "MonetaryAmount", value: 20, currency: "MAD" },
                shippingDestination: { "@type": "DefinedRegion", addressCountry: "MA", addressRegion: "Casablanca" },
                deliveryTime: {
                  "@type": "ShippingDeliveryTime",
                  handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
                  transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
                },
              },
              {
                "@type": "OfferShippingDetails",
                shippingRate: { "@type": "MonetaryAmount", value: 35, currency: "MAD" },
                shippingDestination: { "@type": "DefinedRegion", addressCountry: "MA" },
                deliveryTime: {
                  "@type": "ShippingDeliveryTime",
                  handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
                  transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 1, unitCode: "DAY" },
                },
              },
            ],
          },
        }
      : {}),
  };

  const breadcrumbItems = [
    { name: locale === "ar" ? "الرئيسية" : "Accueil", path: "/" },
    { name: locale === "ar" ? "المتجر" : "Boutique", path: "/boutique" },
    ...(product.brandName ? [{ name: product.brandName, path: brandHref }] : []),
    { name: product.name, path: `/parfum/${product.slug}` },
  ];
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${productUrl}#breadcrumb`,
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: localizedPageUrl(locale, item.path),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Breadcrumbs */}
      <div className="shell pt-6 sm:pt-8">
        <Breadcrumbs
          items={breadcrumbItems.map((item, index) => ({
            label: item.name,
            href: index === breadcrumbItems.length - 1 ? undefined : item.path,
          }))}
        />
      </div>

      {/* Hero : image + buy box */}
      <section className="shell grid gap-8 pb-10 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16 lg:pt-10">
       {/* Galerie produit */}
<div>
  <Gallery product={product} />
</div>

        {/* Colonne droite */}
        <div className="lg:sticky lg:top-28 space-y-0">
          <BuyBox product={product} />
          <ProductSpecs product={product} locale={locale} />
          <ScentNotes product={product} />
        </div>
      </section>

      {/* Description longue */}
      <section className="shell border-t border-forest/10 py-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-normal text-forest-deep">
              {locale === "ar" ? `حول ${product.name}` : `À propos de ${product.name}`}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>
            {product.brandName && (
              <Link href={localePath(locale, brandHref)} className="mt-5 inline-block text-sm font-medium text-gold-dark hover:text-forest-deep">
                {locale === "ar" ? `اكتشف عطور ${product.brandName}` : `Découvrir les parfums ${product.brandName}`} →
              </Link>
            )}
            <nav aria-label={locale === "ar" ? "روابط مفيدة" : "Liens utiles"} className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link href={localePath(locale, collectionHref)} className="text-gold-dark underline underline-offset-4">
                {locale === "ar" ? "عطور من الفئة نفسها" : "Parfums de la même catégorie"}
              </Link>
              {arabicHouse && <Link href={localePath(locale, "/journal/choisir-parfum-arabe-maroc")} className="text-gold-dark underline underline-offset-4">
                {locale === "ar" ? "دليل اختيار العطر العربي" : "Guide du parfum arabe"}
              </Link>}
              <Link href={localePath(locale, "/journal/reconnaitre-parfum-original-maroc")} className="text-gold-dark underline underline-offset-4">
                {locale === "ar" ? "التحقق من أصالة العطر" : "Vérifier l'authenticité d'un parfum"}
              </Link>
            </nav>
          </div>
        </section>

      {/* FAQ */}
      <div className="shell pb-12">
        <ProductFaq product={product} locale={locale} />
      </div>

      {/* Produits similaires */}
      {related.length > 0 && (
        <section className="shell border-t border-forest/10 py-14">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl font-normal text-forest-deep">
              {locale === "ar" ? "قد يعجبك أيضًا" : "Vous aimerez aussi"}
            </h2>
            <Link
              href={localePath(locale, "/boutique")}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-forest-deep"
            >
              {locale === "ar" ? "عرض الكل" : "Voir tout"} →
            </Link>
          </div>
          <ProductGrid products={related} priorityCount={0} />
        </section>
      )}
    </>
  );
}
