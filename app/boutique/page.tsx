import type { Metadata } from "next";
import { Suspense } from "react";
import { products } from "@/lib/catalog";
import { SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { shopCopy } from "@/lib/translation";
import { ProductGrid } from "@/components/product/ProductCard";
import { ShopClient } from "@/components/shop/ShopClient";
import { Breadcrumbs } from "@/components/ui/misc";

export const metadata: Metadata = {
  title: "La boutique — tous nos parfums",
  description:
    `${products.length} parfums sélectionnés et éprouvés : RiiFFS, Nusuk, Riviera de Milán, Gulf Orchid, Maison Asrar. Filtrez par famille olfactive, genre, saison ou marque de créateur.`,
  alternates: { canonical: "/boutique" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "La boutique — Achraf Parfum",
  url: `${SITE.url}/boutique`,
  numberOfItems: products.length,
};

export default async function BoutiquePage() {
  const locale = await pageLocale();
  const tr = (obj: { fr: string; ar: string }) => obj[locale];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="shell pt-8">
        <Breadcrumbs items={[
          { label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" },
          { label: tr(shopCopy.title) },
        ]} />
      </div>
      {/* Le fallback est rendu dans le HTML statique : les moteurs voient les produits
          même si le catalogue filtrable s'hydrate ensuite côté client. */}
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
      <ProductGrid products={products.slice(0, 16)} priorityCount={4} />
    </div>
  );
}
