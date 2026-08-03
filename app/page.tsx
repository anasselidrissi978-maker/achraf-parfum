import Link from "next/link";
import { bestSellers, newArrivals, onSale, products } from "@/lib/catalog";
import { faq } from "@/lib/data/faq";
import { SITE } from "@/lib/nav";
import { Categories } from "@/components/home/Categories";
import { Hero } from "@/components/home/Hero";
import { Houses } from "@/components/home/Houses";
import { Inspirations } from "@/components/home/Inspirations";
import { Instagram } from "@/components/home/Instagram";
import { PromoWeek } from "@/components/home/PromoWeek";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyUs } from "@/components/home/WhyUs";
import { ProductRail } from "@/components/product/ProductRail";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/misc";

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

export default function HomePage() {
  const promo = onSale[0] ?? products[0];
  const best = bestSellers.slice(0, 8);
  const fresh = newArrivals.slice(0, 8);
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

      <Hero />
      <Categories />

      {/* Meilleures ventes */}
      <section className="section bg-paper">
        <div className="shell">
          <Reveal>
            <SectionHeading
              align="between"
              kicker="Les incontournables"
              title={
                <>
                  Meilleures <span className="display-italic text-gold-dark">ventes</span>
                </>
              }
              intro="Les parfums que nos clients reprennent. Ceux dont on nous demande la référence dans la rue."
              action={
                <ButtonLink
                  href="/boutique?tri=populaire"
                  variant="outline"
                  icon={<IconArrowRight width={15} height={15} />}
                >
                  Tout voir
                </ButtonLink>
              }
            />
          </Reveal>
          <ProductRail products={best} className="mt-14" />
        </div>
      </section>

      <Houses />
      <PromoWeek product={promo} />

      {/* Nouveautés */}
      <section className="section bg-ivory">
        <div className="shell">
          <Reveal>
            <SectionHeading
              align="between"
              kicker="Arrivages"
              title={
                <>
                  Les <span className="display-italic text-gold-dark">nouveautés</span>
                </>
              }
              intro="Sélectionnées ce mois-ci, éprouvées avant d'être mises en rayon."
              action={
                <ButtonLink
                  href="/nouveautes"
                  variant="outline"
                  icon={<IconArrowRight width={15} height={15} />}
                >
                  Tous les arrivages
                </ButtonLink>
              }
            />
          </Reveal>
          <ProductRail products={fresh} className="mt-14" />
        </div>
      </section>

      <Inspirations />
      <WhyUs />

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
              d&apos;intensité avec les 77 références du catalogue. Deux minutes, aucune
              inscription.
            </p>
            <div className="mt-10 flex justify-center">
              <ButtonLink
                href="/quiz"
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
              Une question qui n&apos;est pas là ? Notre équipe répond sur WhatsApp du lundi
              au samedi.
            </p>
            <Link
              href="/faq"
              className="mt-7 inline-block text-2xs uppercase tracking-[0.2em] text-forest link-underline"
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
