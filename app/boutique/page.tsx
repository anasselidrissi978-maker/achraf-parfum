import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CATALOG_PAGE_SIZE, hasCatalogFilters, parseCatalogPage } from "@/lib/catalog-pagination";
import { getPublicCatalog } from "@/lib/public-catalog";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo";
import { pageLocale } from "@/lib/server-locale";
import { shopCopy } from "@/lib/translation";
import { ProductGrid } from "@/components/product/ProductCard";
import { ShopClient } from "@/components/shop/ShopClient";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export const dynamic = "force-dynamic";

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const locale = await pageLocale();
  const params = await searchParams;
  const page = parseCatalogPage(typeof params.page === "string" ? params.page : params.page ? "" : null);
  if (page === null) notFound();
  const isPaginated = !hasCatalogFilters(params) && page !== null && page > 1;
  if (isPaginated) {
    const { products } = await getPublicCatalog();
    if (page > Math.max(1, Math.ceil(products.length / CATALOG_PAGE_SIZE))) notFound();
  }
  const suffix = isPaginated ? `?page=${page}` : "";
  const canonical = `${localizedPageUrl(locale, "/boutique")}${suffix}`;
  const alternates = localizedAlternates("/boutique");

  return {
    title: locale === "ar"
      ? `المتجر — جميع العطور${isPaginated ? ` — الصفحة ${page}` : ""}`
      : `La boutique — tous nos parfums${isPaginated ? ` — page ${page}` : ""}`,
    description: locale === "ar"
      ? "اكتشف العطور المتوفرة لدى أشرف بارفان، وصفِّ النتائج حسب العلامة أو الفئة أو السعر. توصيل إلى جميع أنحاء المغرب."
      : "Parfums orientaux sélectionnés : Ibraq, Gulf Orchid, Maison Asrar, Riiffs, Gissah. Filtrez par marque, genre ou prix. Livraison partout au Maroc.",
    alternates: {
      canonical,
      languages: Object.fromEntries(
        Object.entries(alternates).map(([language, url]) => [language, `${url}${suffix}`]),
      ),
    },
  };
}

export default async function BoutiquePage({ searchParams }: { searchParams: SearchParams }) {
  const locale = await pageLocale();
  const tr = (obj: { fr: string; ar: string }) => obj[locale];
  const params = await searchParams;
  const page = parseCatalogPage(typeof params.page === "string" ? params.page : params.page ? "" : null);
  if (page === null) notFound();

  const { products } = await getPublicCatalog();
  const seoPagination = !hasCatalogFilters(params);
  const pageCount = Math.max(1, Math.ceil(products.length / CATALOG_PAGE_SIZE));
  if (seoPagination && page > pageCount) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: locale === "ar" ? "المتجر — أشرف بارفان" : "La boutique — Achraf Parfum",
    url: `${localizedPageUrl(locale, "/boutique")}${seoPagination && page > 1 ? `?page=${page}` : ""}`,
    numberOfItems: products.length,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={<ShopFallback />}>
        <ShopClient
          allProducts={products}
          locale={locale}
          title={tr(shopCopy.title)}
          intro={tr(shopCopy.intro)}
          seoPagination={seoPagination}
          currentPage={page}
        />
      </Suspense>
    </>
  );
}

function ShopFallback() {
  return (
    <div className="shell grid gap-12 pb-24 pt-10 lg:grid-cols-[16rem_1fr] lg:gap-14">
      <div className="hidden space-y-6 lg:block" aria-hidden>
        {Array.from({ length: 6 }, (_, i) => <div key={i} className="h-8 w-full skeleton" />)}
      </div>
      <ProductGrid products={[]} priorityCount={4} />
    </div>
  );
}
