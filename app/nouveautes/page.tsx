import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { houses, newArrivals, products } from "@/lib/catalog";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { formatPrice } from "@/lib/utils";
import { ProductGrid } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Nouveautés — les derniers arrivages",
  description:
    "Les parfums arrivés ce mois-ci chez Achraf Parfum. Sélectionnés, testés en boutique, puis mis en rayon. Livraison partout au Maroc.",
  alternates: { canonical: "/nouveautes" },
};

export default async function NouveautesPage() {
  const locale = await pageLocale();
  const items = newArrivals.length ? newArrivals : products.slice(0, 12);
  const hero = items[0];
  const rest = items.slice(1);

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Nouveautés — Achraf Parfum",
    url: `${SITE.url}/nouveautes`,
    numberOfItems: items.length,
  };

  const month = new Intl.DateTimeFormat("fr-MA", {
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Nouveautés" }]} />
      </div>

      {/* En-tête */}
      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <p className="eyebrow">Arrivages · {month}</p>
          <h1 className="mt-4 max-w-4xl text-d1 leading-[0.95]">
            Les <span className="display-italic text-gold-dark">nouveautés</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            Chaque mois, nous ajoutons une poignée de références. Pas plus. Chacune a été
            portée pendant une semaine complète avant d&apos;entrer au catalogue — c&apos;est
            la seule manière de savoir comment un parfum vieillit sur la peau.
          </p>
        </Reveal>
      </section>

      {/* Mise en avant */}
      {hero && (
        <section className="pb-[var(--spacing-section)]">
          <div className="shell">
            <Reveal>
              <div className="grid overflow-hidden border border-forest/12 lg:grid-cols-[1.15fr_1fr]">
                <Link href={localePath(locale, `/parfum/${hero.slug}`)} className="group relative block overflow-hidden bg-cream">
                  <Image
                    src={hero.images.hero}
                    alt={hero.name}
                    width={1200}
                    height={1000}
                    priority
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="h-full min-h-[24rem] w-full object-cover transition-transform duration-[1.7s] ease-[var(--ease-expo)] group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-5 top-5 bg-forest px-3 py-1.5 text-2xs font-medium uppercase tracking-[0.16em] text-cream">
                    Le coup de cœur du mois
                  </span>
                </Link>

                <div className="flex flex-col justify-center bg-cream/40 p-8 lg:p-14">
                  <p className="text-2xs uppercase tracking-[0.2em] text-gold-dark">
                    {hero.house.replace(/-/g, " ")} · {hero.familyLabel}
                  </p>
                  <h2 className="mt-3 text-d3">
                    <Link href={localePath(locale, `/parfum/${hero.slug}`)} className="link-underline">
                      {hero.name}
                    </Link>
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-muted">
                    {hero.familyDesc}
                  </p>
                  {hero.inspiredBy && (
                    <p className="mt-4 text-sm italic text-muted">
                      Dans l&apos;esprit de {hero.inspiredBy} — {hero.inspiredHouse}
                    </p>
                  )}
                  <dl className="mt-7 grid grid-cols-2 gap-5 text-sm">
                    <div>
                      <dt className="text-2xs uppercase tracking-[0.16em] text-faint">
                        Notes de tête
                      </dt>
                      <dd className="mt-1 text-ink-soft">{hero.notes.top.join(", ")}</dd>
                    </div>
                    <div>
                      <dt className="text-2xs uppercase tracking-[0.16em] text-faint">
                        Notes de fond
                      </dt>
                      <dd className="mt-1 text-ink-soft">{hero.notes.base.join(", ")}</dd>
                    </div>
                  </dl>
                  <div className="mt-9 flex flex-wrap items-center gap-5">
                    <span className="tnum font-display text-[2rem] leading-none text-forest">
                      {formatPrice(hero.price)}
                    </span>
                    <ButtonLink
                      href={localePath(locale, `/parfum/${hero.slug}`)}
                      icon={<IconArrowRight width={15} height={15} />}
                    >
                      Découvrir
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Grille */}
      {rest.length > 0 && (
        <section className="pb-[var(--spacing-section)]">
          <div className="shell">
            <Reveal>
              <h2 className="text-d3">
                Également <span className="display-italic text-gold-dark">arrivés</span>
              </h2>
            </Reveal>
            <ProductGrid products={rest} className="mt-12" />
          </div>
        </section>
      )}

      {/* Par maison */}
      <section className="border-t border-forest/10 bg-cream/45 py-16">
        <div className="shell">
          <p className="eyebrow">Explorer par maison</p>
          <h2 className="mt-3 text-d4">Chaque maison, son rythme</h2>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {houses.map((h) => (
              <li key={h.slug}>
                <Link
                  href={localePath(locale, `/maisons/${h.slug}`)}
                  className="inline-flex h-10 items-center rounded-pill border border-forest/15 px-5 text-sm text-ink-soft transition-colors duration-400 hover:border-forest hover:bg-forest hover:text-cream"
                >
                  {h.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
