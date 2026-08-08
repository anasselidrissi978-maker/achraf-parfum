import type { Metadata } from "next";
import { Suspense } from "react";
import { getPublicCatalog } from "@/lib/public-catalog";
import { SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { shopCopy } from "@/lib/translation";
import { ProductGrid } from "@/components/product/ProductCard";
import { ShopClient } from "@/components/shop/ShopClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "La boutique — tous nos parfums",
  description:
    "30 parfums orientaux sélectionnés et éprouvés : Riiffs, Gulf Orchid, Maison Asrar. Filtrez par famille olfactive, genre ou marque. Livraison partout au Maroc.",
};

export default async function BoutiquePage() {
  const locale = await pageLocale();
  const tr = (obj: { fr: string; ar: string }) => obj[locale];
  const { products } = await getPublicCatalog();

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "La boutique — Achraf Parfum",
    url: `${SITE.url}/boutique`,
    numberOfItems: products.length,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Suspense fallback={<ShopFallback />}>
        <ShopClient
          allProducts={products}
          locale={locale}
          title={tr(shopCopy.title)}
          intro={tr(shopCopy.intro)}
        />
      </Suspense>
    </>
  );
}

function ShopFallback() {
  return (
    <div className="shell grid gap-12 pb-24 pt-10 lg:grid-cols-[16rem_1fr] lg:gap-14">
      <div className="hidden space-y-6 lg:block" aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-8 w-full skeleton" />
        ))}
      </div>
      <ProductGrid products={[]} priorityCount={4} />
    </div>
  );
}
