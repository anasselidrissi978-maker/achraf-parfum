import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getHouse, getProduct, products } from "@/lib/catalog";
import { SITE } from "@/lib/nav";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { localizedPageUrl } from "@/lib/seo";
import { pageLocale } from "@/lib/server-locale";
import { BuyBox } from "@/components/product/BuyBox";
import { ScentNotes } from "@/components/product/ScentNotes";
import { Breadcrumbs } from "@/components/ui/misc";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const locale = await pageLocale();
  const house = getHouse(product.house)?.name ?? product.house;
  const title = `${product.name} — ${house}`;
  const description = `${product.name}, parfum ${product.gender} par ${house}. Livraison partout au Maroc et paiement à la livraison.`;
  const url = localizedPageUrl(locale, `/parfum/${product.slug}`);

  return {
    title,
    description,
    openGraph: {
      type: "website",
      url,
      title,
      description,
      images: [{ url: product.images.hero, alt: `${product.name} par ${house}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.images.hero],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await pageLocale();
  const product = getProduct(slug);
  if (!product) notFound();
  const house = getHouse(product.house);
  const productUrl = localizedPageUrl(locale, `/parfum/${product.slug}`);
  const availability = product.status === "in"
    ? "https://schema.org/InStock"
    : product.status === "low"
      ? "https://schema.org/LimitedAvailability"
      : "https://schema.org/PreOrder";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    description: product.familyDesc,
    sku: product.slug,
    url: productUrl,
    image: [
      `${SITE.url}${product.images.card}`,
      `${SITE.url}${product.images.hero}`,
    ],
    brand: { "@type": "Brand", name: house?.name ?? product.house },
    category: `Parfum ${product.gender}`,
    additionalProperty: [
      { "@type": "PropertyValue", name: "Concentration", value: product.concentrationLabel },
      { "@type": "PropertyValue", name: "Contenance", value: `${product.size} ml` },
    ],
    ...(PRICES_PUBLISHED
      ? {
          offers: {
            "@type": "Offer",
            url: productUrl,
            priceCurrency: "MAD",
            price: product.price,
            availability,
            itemCondition: "https://schema.org/NewCondition",
          },
        }
      : {}),
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><div className="shell pt-6 sm:pt-8"><Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Boutique", href: "/boutique" }, { label: product.name }]} /></div><section className="shell grid gap-8 pb-20 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16 lg:pt-10"><div className="overflow-hidden rounded-2xl bg-[#f7f0e4]"><Image src={product.images.card} alt={product.name} width={1000} height={1250} priority sizes="(max-width: 1024px) 100vw, 52vw" className="ratio-bottle w-full object-cover" /></div><div className="lg:sticky lg:top-28"><BuyBox product={product} /><ScentNotes product={product} /></div></section></>;
}
