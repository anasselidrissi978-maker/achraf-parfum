import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getHouse, getProduct, products } from "@/lib/catalog";
import { SITE } from "@/lib/nav";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { BuyBox } from "@/components/product/BuyBox";
import { Breadcrumbs } from "@/components/ui/misc";

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const product = getProduct(slug); if (!product) return {}; const house = getHouse(product.house)?.name ?? product.house; return { title: `${product.name} — ${house}`, description: `${product.name}, parfum ${product.gender} par ${house}. Livraison partout au Maroc et paiement à la livraison.`, alternates: { canonical: `/parfum/${product.slug}` }, openGraph: { title: `${product.name} — ${house}`, description: product.familyDesc, images: [product.images.hero] } }; }
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const product = getProduct(slug); if (!product) notFound(); const house = getHouse(product.house);
  const schema = { "@context": "https://schema.org", "@type": "Product", name: product.name, image: `${SITE.url}${product.images.card}`, brand: { "@type": "Brand", name: house?.name ?? product.house }, category: `Parfum ${product.gender}`, ...(PRICES_PUBLISHED ? { offers: { "@type": "Offer", url: `${SITE.url}/parfum/${product.slug}`, priceCurrency: "MAD", price: product.price, availability: "https://schema.org/InStock" } } : {}) };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><div className="shell pt-6 sm:pt-8"><Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Boutique", href: "/boutique" }, { label: product.name }]} /></div><section className="shell grid gap-8 pb-20 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16 lg:pt-10"><div className="overflow-hidden rounded-2xl bg-[#f7f0e4]"><Image src={product.images.card} alt={product.name} width={1000} height={1250} priority sizes="(max-width: 1024px) 100vw, 52vw" className="ratio-bottle w-full object-cover" /></div><div className="lg:sticky lg:top-28"><BuyBox product={product} /></div></section></>;
}
