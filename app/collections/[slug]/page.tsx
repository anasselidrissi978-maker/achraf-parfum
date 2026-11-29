import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { collections, getCollection } from "@/lib/catalog";
import { getPublicCatalog } from "@/lib/public-catalog";
import { COLLECTION_COVER } from "@/lib/covers";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { pageLocale } from "@/lib/server-locale";
import { formatPrice } from "@/lib/utils";
import { ProductGrid } from "@/components/product/ProductCard";
import { ShopClient } from "@/components/shop/ShopClient";
import { Breadcrumbs } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export const dynamic = "force-dynamic";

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
  return {
    title: c.title,
    description: `${c.longDescription} ${n} parfums disponibles chez Achraf Parfum, livrés partout au Maroc.`,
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
  const min = items.length ? Math.min(...items.map((p) => p.price)) : 0;
  const others = collections.filter((x) => x.slug !== slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.title,
    description: c.longDescription,
    url: `${SITE.url}/collections/${c.slug}`,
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
              { label: "Accueil", href: "/" },
              { label: "Collections", href: "/collections" },
              { label: c.title.replace("Collection ", "") },
            ]}
          />

          <Reveal className="mt-12">
            <p className="eyebrow text-gold-light">{c.kicker}</p>
            <h1 className="mt-4 max-w-3xl text-d1 leading-[0.95] text-cream">
              {c.title.replace("Collection ", "")}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream/68">
              {c.longDescription}
            </p>
            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-3 text-2xs uppercase tracking-[0.18em] text-cream/45">
              <span>{items.length} parfums</span>
              <span className="text-gold">◆</span>
              {PRICES_PUBLISHED && (
                <>
                  <span>dès {formatPrice(min)}</span>
                  <span className="text-gold">◆</span>
                </>
              )}
              <span>
                {new Set(items.map((p) => p.house)).size} maisons
              </span>
            </div>
          </Reveal>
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
        <ShopClient allProducts={items} />
      </Suspense>

      {/* Autres collections */}
      <section className="border-t border-forest/10 bg-cream/45 py-16">
        <div className="shell">
          <p className="eyebrow">Poursuivre</p>
          <h2 className="mt-3 text-d4">Les autres collections</h2>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={localePath(locale, `/collections/${o.slug}`)}
                  className="inline-flex h-10 items-center rounded-pill border border-forest/15 px-5 text-sm text-ink-soft transition-colors duration-400 hover:border-forest hover:bg-forest hover:text-cream"
                >
                  {o.title.replace("Collection ", "")}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
