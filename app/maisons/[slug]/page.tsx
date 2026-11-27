import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPublicCatalog } from "@/lib/public-catalog";
import { DEDICATED_BRAND_SLUGS, brandPath } from "@/lib/brand-path";
import { localePath } from "@/lib/locale";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo";
import { pageLocale } from "@/lib/server-locale";
import { ProductGrid } from "@/components/product/ProductCard";
import { ShopClient } from "@/components/shop/ShopClient";
import { Breadcrumbs } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight } from "@/components/ui/Icons";

// Lit la locale depuis les en-têtes de la requête : génération statique
// impossible sans provoquer DYNAMIC_SERVER_USAGE sur Vercel.
export const dynamic = "force-dynamic";

/**
 * Marques confirmées avec page dédiée. Toute autre marque (y compris Rayhaan,
 * Pendora Scents, KISSA) continue de 404 ou de rediriger vers la boutique
 * filtrée — ne pas étendre sans validation du client.
 */
const isDedicatedBrand = (slug: string): boolean =>
  (DEDICATED_BRAND_SLUGS as readonly string[]).includes(slug);

async function loadBrand(slug: string) {
  const { products, brands } = await getPublicCatalog();
  const brand = brands.find((b) => b.slug === slug);
  const items = products.filter((p) => p.house === slug);
  const otherBrands = brands.filter((b) => b.slug !== slug && isDedicatedBrand(b.slug));
  return { brand, items, otherBrands };
}

function brandDescription(
  locale: "fr" | "ar",
  brandName: string,
  count: number,
): string {
  if (locale === "ar") {
    return `اكتشف ${count} ${count > 1 ? "عطرًا" : "عطرًا"} من ${brandName} لدى أشرف بارفان، مع التوصيل إلى جميع أنحاء المغرب والدفع عند الاستلام.`;
  }
  return `Découvrez ${count} parfum${count > 1 ? "s" : ""} ${brandName} chez Achraf Parfum, livré${count > 1 ? "s" : ""} partout au Maroc avec paiement à la livraison.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isDedicatedBrand(slug)) return {};
  const { brand, items } = await loadBrand(slug);
  if (!brand) return {};
  const locale = await pageLocale();
  const description = brandDescription(locale, brand.name, items.length);
  const title = locale === "ar" ? `${brand.name} — عطور` : `${brand.name} — Parfums`;
  const url = localizedPageUrl(locale, `/maisons/${slug}`);

  return {
    title: `${title} | Achraf Parfum`,
    description,
    alternates: {
      canonical: url,
      languages: localizedAlternates(`/maisons/${slug}`),
    },
    openGraph: {
      type: "website",
      url,
      title: `${brand.name} · Achraf Parfum`,
      description,
    },
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isDedicatedBrand(slug)) notFound();

  const locale = await pageLocale();
  const { brand, items, otherBrands } = await loadBrand(slug);
  if (!brand) notFound();

  const pageUrl = localizedPageUrl(locale, `/maisons/${slug}`);
  const description = brandDescription(locale, brand.name, items.length);
  const h1 = locale === "ar" ? `عطور ${brand.name}` : `Parfums ${brand.name}`;
  // Familles olfactives réellement présentes au catalogue, dans l'ordre d'apparition.
  const families = Array.from(new Set(items.map((p) => p.familyLabel).filter(Boolean))).slice(0, 6);
  // Visuel pris dans le catalogue réel : le produit phare, sinon le premier disponible.
  const hero = items.find((p) => p.isBestSeller)?.images.hero ?? items[0]?.images.hero;

  const breadcrumbItems = [
    { name: locale === "ar" ? "الرئيسية" : "Accueil", path: "/" },
    { name: locale === "ar" ? "العلامات" : "Nos marques", path: "/maisons" },
    { name: brand.name, path: `/maisons/${slug}` },
  ];

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#collection`,
    name: h1,
    description,
    url: pageUrl,
  };
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${pageUrl}#items`,
    numberOfItems: items.length,
    itemListElement: items.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: localizedPageUrl(locale, `/parfum/${p.slug}`),
      name: p.name,
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: localizedPageUrl(locale, item.path),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* En-tête */}
      <section className="relative overflow-hidden border-b border-forest/10 bg-forest-deep">
        {hero && (
          <>
            <Image src={hero} alt="" fill sizes="100vw" className="object-cover opacity-25" />
            <div className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/88 to-forest-deep/55" />
          </>
        )}
        <div className="shell relative py-10 sm:py-14">
          <Breadcrumbs
            tone="light"
            items={breadcrumbItems.map((item, index) => ({
              label: item.name,
              href: index === breadcrumbItems.length - 1 ? undefined : item.path,
            }))}
          />
          <Reveal className="mt-8 text-center">
            <p className="eyebrow text-gold-light">
              {locale === "ar" ? "علامة عطور" : "Maison de parfum"}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-light leading-[1.02] text-ivory">
              {h1}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/65 sm:text-base">
              {description}
            </p>
            {families.length > 0 && (
              <p className="mt-5 text-2xs uppercase tracking-[0.18em] text-cream/45">
                {locale === "ar" ? "العائلات العطرية" : "Familles olfactives"} · {families.join(" · ")}
              </p>
            )}
          </Reveal>
        </div>
      </section>

      {/* Catalogue de la marque, filtrable */}
      <section className="shell py-14 sm:py-20">
        {items.length > 0 ? (
          <Suspense
            fallback={
              <div className="py-4">
                <ProductGrid products={items.slice(0, 16)} priorityCount={4} />
              </div>
            }
          >
            <ShopClient allProducts={items} lockedHouse={slug} />
          </Suspense>
        ) : (
          <div className="mx-auto max-w-xl border border-forest/12 bg-cream/35 p-8 text-center">
            <p className="text-base text-muted">
              {locale === "ar"
                ? "لا يوجد منتج منشور لهذه العلامة حاليًا."
                : "Aucun produit publié pour cette marque pour le moment."}
            </p>
          </div>
        )}
      </section>

      {/* Poursuivre : autres marques, catalogue complet, Nos marques */}
      <section className="section border-t border-forest/10 bg-cream/45">
        <div className="shell">
          <p className="eyebrow">{locale === "ar" ? "تابع التصفح" : "Poursuivre"}</p>
          <h2 className="mt-3 text-d4">
            {locale === "ar" ? "علامات أخرى تهمك" : "D'autres marques à découvrir"}
          </h2>

          {otherBrands.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-2.5">
              {otherBrands.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={localePath(locale, brandPath(other.slug))}
                    className="inline-flex h-10 items-center rounded-pill border border-forest/15 px-5 text-sm text-ink-soft transition-colors duration-400 hover:border-forest hover:bg-forest hover:text-cream"
                  >
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={localePath(locale, "/maisons")}
              className="group inline-flex items-center gap-3 border border-forest/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-forest hover:bg-forest hover:text-cream"
            >
              {locale === "ar" ? "كل العلامات" : "Toutes les marques"}
              <IconArrowRight width={15} height={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={localePath(locale, "/boutique")}
              className="group inline-flex items-center gap-3 border border-forest/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-forest hover:bg-forest hover:text-cream"
            >
              {locale === "ar" ? "كل المتجر" : "Tout le catalogue"}
              <IconArrowRight width={15} height={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
