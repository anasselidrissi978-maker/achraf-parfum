import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { designers, getProduct, products } from "@/lib/catalog";
import { SITE } from "@/lib/nav";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";
import { Breadcrumbs, SectionHeading } from "@/components/ui/misc";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Trouver l'équivalence — par marque de créateur",
  description:
    "Vous aimez un parfum de créateur ? Découvrez les interprétations proposées par nos maisons orientales. 33 marques référencées, équivalences indiquées en toute transparence.",
  alternates: { canonical: "/inspirations" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Inspirations — Achraf Parfum",
  url: `${SITE.url}/inspirations`,
};

export default async function InspirationsPage() {
  const locale = await pageLocale();
  const withInspiration = products.filter((p) => p.inspiredSlug).length;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Inspirations" }]} />
      </div>

      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <SectionHeading
            align="left"
            kicker="Trouver l'équivalence"
            title={
              <>
                Le parfum que vous aimez,{" "}
                <span className="display-italic text-gold-dark">autrement</span>
              </>
            }
            intro="Choisissez la marque de créateur qui vous plaît — nous vous montrons les créations de nos maisons dont l'accord principal s'en rapproche le plus. Ce ne sont pas des copies : ce sont des compositions originales, à un tarif accessible."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-y border-forest/10 py-6 text-sm">
            <p className="text-muted">
              <strong className="tnum font-normal text-forest">{designers.length}</strong>{" "}
              marques de créateurs référencées
            </p>
            <p className="text-muted">
              <strong className="tnum font-normal text-forest">{withInspiration}</strong>{" "}
              parfums avec référence olfactive
            </p>
            <p className="text-muted">
              <strong className="font-normal text-forest">100 %</strong> transparent
            </p>
          </div>
        </Reveal>
      </section>

      {/* Grille des marques */}
      <section className="pb-[var(--spacing-section)]">
        <div className="shell">
          <Stagger
            className="grid grid-cols-1 gap-px bg-forest/10 sm:grid-cols-2 lg:grid-cols-3"
            step={0.04}
          >
            {designers.map((d) => {
              const sample = getProduct(d.products[0]);
              const min = Math.min(
                ...d.products.map((s) => getProduct(s)?.price ?? Infinity),
              );
              return (
                <StaggerItem key={d.slug}>
                  <Link
                    href={localePath(locale, `/inspirations/${d.slug}`)}
                    className="group relative flex h-full min-h-[13rem] flex-col justify-between overflow-hidden bg-ivory p-7"
                  >
                    {sample && (
                      <Image
                        src={sample.images.card}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover opacity-0 transition-opacity duration-[1.3s] ease-[var(--ease-expo)] group-hover:opacity-22"
                      />
                    )}
                    <div className="relative">
                      <p className="text-2xs uppercase tracking-[0.18em] text-gold-dark">
                        Dans l&apos;esprit de
                      </p>
                      <h2 className="mt-2 font-display text-[1.75rem] font-light leading-tight text-forest-deep transition-colors duration-500 group-hover:text-gold-dark">
                        {d.name}
                      </h2>
                    </div>
                    <div className="relative mt-6 flex items-end justify-between gap-4">
                      <p className="text-sm text-muted">
                        {d.count} interprétation{d.count > 1 ? "s" : ""}
                      </p>
                      {PRICES_PUBLISHED && (
                        <p className="tnum text-2xs text-faint">dès {formatPrice(min)}</p>
                      )}
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Note de transparence */}
      <section className="border-t border-forest/10 bg-cream/50 py-16">
        <div className="shell max-w-3xl">
          <Reveal>
            <p className="eyebrow">Notre position</p>
            <h2 className="mt-4 text-d4">Pourquoi nous l&apos;écrivons noir sur blanc</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Beaucoup de boutiques vendent ces parfums en laissant croire qu&apos;il
                s&apos;agit des originaux. Nous faisons l&apos;inverse : chaque fiche
                indique clairement la maison qui a créé le parfum, et la référence
                olfactive dont il se rapproche.
              </p>
              <p>
                Les créations de RiiFFS, Nusuk, Riviera de Milán, Gulf Orchid et Maison
                Asrar sont des parfums originaux, avec leurs propres formules, leurs
                flacons et leurs noms. Les marques de créateurs citées ne sont mentionnées
                qu&apos;à titre de repère olfactif — nous ne leur sommes affiliés
                d&apos;aucune manière.
              </p>
              <p>
                Concrètement : l&apos;accord principal est souvent très proche, surtout au
                départ. Les matières premières et l&apos;évolution sur peau, elles,
                diffèrent. C&apos;est ce que nous vous disons en boutique — autant
                l&apos;écrire ici.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
