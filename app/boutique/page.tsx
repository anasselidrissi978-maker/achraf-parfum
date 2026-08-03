import type { Metadata } from "next";
import { Suspense } from "react";
import { products } from "@/lib/catalog";
import { SITE } from "@/lib/nav";
import { ProductGrid } from "@/components/product/ProductCard";
import { ShopClient } from "@/components/shop/ShopClient";
import { Breadcrumbs } from "@/components/ui/misc";

export const metadata: Metadata = {
  title: "La boutique — tous nos parfums",
  description:
    "77 parfums sélectionnés et éprouvés : RiiFFS, Nusuk, Riviera de Milán, Gulf Orchid, Maison Asrar. Filtrez par famille olfactive, genre, saison ou marque de créateur.",
  alternates: { canonical: "/boutique" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "La boutique — Achraf Parfum",
  url: `${SITE.url}/boutique`,
  numberOfItems: products.length,
};

export default function BoutiquePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Boutique" }]} />
      </div>
      {/* Le fallback est rendu dans le HTML statique : les moteurs voient les produits
          même si le catalogue filtrable s'hydrate ensuite côté client. */}
      <Suspense fallback={<ShopFallback />}>
        <ShopClient
          allProducts={products}
          title="La boutique"
          intro="Soixante-dix-sept parfums, cinq maisons, une seule règle : nous ne référençons que ce que nous portons nous-mêmes. Filtrez par famille, par saison, ou par le parfum de créateur que vous cherchez à retrouver."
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
