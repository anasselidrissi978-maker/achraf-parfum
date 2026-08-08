import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicProduct, getPublicCatalog } from "@/lib/public-catalog";
import { SITE } from "@/lib/nav";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { localizedPageUrl } from "@/lib/seo";
import { pageLocale } from "@/lib/server-locale";
import { BuyBox } from "@/components/product/BuyBox";
import { ScentNotes } from "@/components/product/ScentNotes";
import { ProductGrid } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/misc";

export const revalidate = 3600;

export async function generateStaticParams() {
  const { products } = await getPublicCatalog();
  return products.map((p) => ({ slug: p.slug }));
}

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
  const title = product.seoTitle ?? `${product.name} — ${product.brandName} | Achraf Parfum`;
  const description =
    product.seoDescription ??
    `${product.name}, parfum ${product.gender} par ${product.brandName}. ${product.concentrationLabel}${product.size ? ` ${product.size}ml` : ""}. Livraison partout au Maroc, paiement à la livraison.`;

  return {
    title,
    description,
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

function ProductSpecs({ product }: { product: Awaited<ReturnType<typeof getPublicProduct>> }) {
  if (!product) return null;
  const specs = [
    { label: "Marque", value: product.brandName },
    { label: "Concentration", value: product.concentrationLabel },
    product.size ? { label: "Contenance", value: `${product.size} ml` } : null,
    { label: "Genre", value: product.gender === "femme" ? "Femme" : product.gender === "homme" ? "Homme" : "Mixte / Unisexe" },
    product.familyLabel ? { label: "Famille olfactive", value: product.familyLabel } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div className="mt-12 border-t border-forest/10 pt-10">
      <h2 className="text-2xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
        Fiche technique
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

function ProductFaq({ product }: { product: Awaited<ReturnType<typeof getPublicProduct>> }) {
  if (!product) return null;
  const allNotes = [
    ...(product.notes.top ?? []),
    ...(product.notes.heart ?? []),
    ...(product.notes.base ?? []),
  ];
  const notesSentence = allNotes.length
    ? allNotes.slice(0, 5).join(", ") + (allNotes.length > 5 ? "…" : "")
    : "des matières soigneusement sélectionnées";

  const faqs = [
    {
      q: `Quelles sont les notes olfactives de ${product.name} ?`,
      a: `${product.name} de ${product.brandName} s'articule autour de ${notesSentence}. La pyramide complète est visible dans la section Notes olfactives ci-dessus.`,
    },
    {
      q: `${product.name} est-il disponible en livraison au Maroc ?`,
      a: `Oui, ${product.name} est livré partout au Maroc avec le service Achraf Parfum. La livraison est disponible à Casablanca, Rabat, Marrakech, Fès, Tanger et dans toutes les autres villes. Le paiement se fait à la livraison.`,
    },
    {
      q: `Quelle est la longévité de ${product.name} ?`,
      a: `${product.name} est un${product.concentrationLabel.toLowerCase().startsWith("e") ? "" : "e"} ${product.concentrationLabel} de ${product.brandName}, une concentration${product.concentrationLabel.includes("Extrait") ? " très concentrée offrant une tenue exceptionnelle de 8 à 12 heures" : " qui offre généralement une tenue de 4 à 8 heures selon la peau"}.`,
    },
    {
      q: `${product.name} convient-il à quelle occasion ?`,
      a: `${product.name} est un parfum ${product.gender === "homme" ? "masculin" : product.gender === "femme" ? "féminin" : "mixte"} de ${product.brandName} qui se prête à ${product.concentrationLabel.includes("Extrait") ? "des occasions spéciales et soirées élégantes" : "une utilisation quotidienne comme pour des occasions spéciales"}.`,
    },
  ];

  return (
    <section className="mt-16 border-t border-forest/10 pt-10">
      <h2 className="font-display text-2xl font-normal text-forest-deep">
        Questions fréquentes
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
  const availability =
    product.status === "in"
      ? "https://schema.org/InStock"
      : product.status === "low"
        ? "https://schema.org/LimitedAvailability"
        : "https://schema.org/PreOrder";

  // Produits similaires : même marque ou même catégorie, max 4
  const related = allProducts
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.house === product.house || p.gender === product.gender),
    )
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
    description: product.familyDesc || product.seoDescription || `${product.name} par ${product.brandName}`,
    sku: product.slug,
    url: productUrl,
    ...(product.images.hero !== "/img/product-placeholder.svg"
      ? { image: [product.images.hero] }
      : {}),
    brand: { "@type": "Brand", name: product.brandName },
    category: `Parfum ${product.gender}`,
    additionalProperty: [
      { "@type": "PropertyValue", name: "Concentration", value: product.concentrationLabel },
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
          },
        }
      : {}),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Quelles sont les notes olfactives de ${product.name} ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: allNotes.length
            ? `${product.name} de ${product.brandName} s'articule autour de : ${allNotes.join(", ")}.`
            : `${product.name} est un parfum ${product.gender} de ${product.brandName}.`,
        },
      },
      {
        "@type": "Question",
        name: `${product.name} est-il disponible en livraison au Maroc ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Oui, ${product.name} est livré partout au Maroc avec paiement à la livraison via Achraf Parfum.`,
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Breadcrumbs */}
      <div className="shell pt-6 sm:pt-8">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Boutique", href: "/boutique" },
            { label: product.brandName, href: `/maisons/${product.house}` },
            { label: product.name },
          ]}
        />
      </div>

      {/* Hero : image + buy box */}
      <section className="shell grid gap-8 pb-10 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16 lg:pt-10">
        {/* Image */}
        <div className="overflow-hidden rounded-2xl bg-[#f7f0e4]">
          <Image
            src={product.images.card}
            alt={`${product.name} — ${product.brandName}`}
            width={1000}
            height={1250}
            priority
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="ratio-bottle w-full object-cover"
          />
        </div>

        {/* Colonne droite */}
        <div className="lg:sticky lg:top-28 space-y-0">
          <BuyBox product={product} />
          <ScentNotes product={product} />
          <ProductSpecs product={product} />
        </div>
      </section>

      {/* Description longue */}
      {product.familyDesc && (
        <section className="shell border-t border-forest/10 py-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-normal text-forest-deep">
              À propos de {product.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{product.familyDesc}</p>
          </div>
        </section>
      )}

      {/* FAQ */}
      <div className="shell pb-12">
        <ProductFaq product={product} />
      </div>

      {/* Produits similaires */}
      {related.length > 0 && (
        <section className="shell border-t border-forest/10 py-14">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl font-normal text-forest-deep">
              Vous aimerez aussi
            </h2>
            <Link
              href="/boutique"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-forest-deep"
            >
              Voir tout →
            </Link>
          </div>
          <ProductGrid products={related} priorityCount={0} />
        </section>
      )}
    </>
  );
}
