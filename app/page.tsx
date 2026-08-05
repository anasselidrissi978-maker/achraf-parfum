import Link from "next/link";
import {
  bestSellers,
  collectionProducts,
  getCollection,
  getProduct,
  newArrivals,
  onSale,
  products,
} from "@/lib/catalog";
import { faq } from "@/lib/data/faq";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { Categories } from "@/components/home/Categories";
import { Hero } from "@/components/home/Hero";
import { Houses } from "@/components/home/Houses";
import { HowToOrder } from "@/components/home/HowToOrder";
import { Inspirations } from "@/components/home/Inspirations";
import { Instagram } from "@/components/home/Instagram";
import { ProductSection } from "@/components/home/ProductSection";
import { PromoWeek } from "@/components/home/PromoWeek";
import { StoreLocation } from "@/components/home/StoreLocation";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustBar } from "@/components/home/TrustBar";
import { WhyUs } from "@/components/home/WhyUs";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  alternates: { canonical: "/" },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE.url}/boutique?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

/**
 * Visuel du hero.
 *
 * Choisi pour sa cohérence chromatique avec le vert profond de la maison :
 * packshot noir et or, lumière chaude, flacon à bouchon couronne qui répond
 * au blason Achraf. Les visuels sur fond rose, blanc ou pastel jurent avec le
 * hero — les éviter ici. Repli sur la meilleure vente si la référence sort
 * du catalogue.
 */
const HERO_SLUG = "imperial-noir";

/** Sélection d'une collection du catalogue, triée par popularité. */
function fromCollection(slug: string, limit = 8) {
  const collection = getCollection(slug);
  if (!collection) return [];
  return collectionProducts(collection)
    .filter((p) => p.status !== "soon")
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

export default async function HomePage() {
  const locale = await pageLocale();
  const promo = onSale[0] ?? products[0];
  const best = bestSellers.slice(0, 8);
  const heroProduct = getProduct(HERO_SLUG) ?? best[0] ?? products[0];
  const fresh = newArrivals.slice(0, 8);
  const women = fromCollection("femme");
  const men = fromCollection("homme");
  const unisex = fromCollection("unisexe");
  const homeFaq = faq.slice(0, 5);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <Hero product={heroProduct} />
      <TrustBar />
      <Categories />

      <ProductSection
        section="newArrivals"
        products={fresh}
        href="/nouveautes"
        tone="ivory"
      />
      <ProductSection
        section="bestSellers"
        products={best}
        href="/boutique?tri=populaire"
        tone="cream"
      />

      <PromoWeek product={promo} />

      <ProductSection
        section="women"
        products={women}
        href="/collections/femme"
        tone="ivory"
      />
      <ProductSection
        section="men"
        products={men}
        href="/collections/homme"
        tone="cream"
      />
      <ProductSection
        section="unisex"
        products={unisex}
        href="/collections/unisexe"
        tone="ivory"
      />

      <Houses />
      <Inspirations />
      <WhyUs />
      <HowToOrder />
      <StoreLocation />

      {/* Quiz */}
      <section className="relative overflow-hidden bg-forest">
        <div className="shell relative py-20 text-center lg:py-28">
          <Reveal>
            <p className="eyebrow text-gold-light">Ne choisissez plus au hasard</p>
            <h2 className="mx-auto mt-5 max-w-3xl text-d2 text-cream">
              Six questions, trois parfums{" "}
              <span className="display-italic text-gold-light">faits pour vous</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/60">
              Notre quiz olfactif croise vos préférences de matières, de saison et
              d&apos;intensité avec les {products.length} références du catalogue. Deux
              minutes, aucune inscription.
            </p>
            <div className="mt-10 flex justify-center">
              <ButtonLink
                href={localePath(locale, "/quiz")}
                size="lg"
                variant="gold"
                icon={<IconArrowRight width={16} height={16} />}
              >
                Commencer le quiz
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <Testimonials />
      <Instagram />

      {/* FAQ */}
      <section className="section bg-ivory">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">Questions fréquentes</p>
            <h2 className="mt-4 text-d3">
              Ce que l&apos;on nous{" "}
              <span className="display-italic text-gold-dark">demande</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Une question qui n&apos;est pas là ? Notre équipe répond sur WhatsApp tous les jours.
            </p>
            <Link
              href={localePath(locale, "/faq")}
              className="link-underline mt-7 inline-block text-2xs uppercase tracking-[0.2em] text-forest"
            >
              Toutes les questions →
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <Accordion
              defaultOpen={homeFaq[0].id}
              items={homeFaq.map((f) => ({ id: f.id, title: f.q, content: <p>{f.a}</p> }))}
            />
          </Reveal>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
