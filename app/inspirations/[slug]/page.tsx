import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { designers, getDesigner, getHouse, productsByDesigner } from "@/lib/catalog";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";
import { ProductGrid } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";
import { Rating } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return designers.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = getDesigner(slug);
  if (!d) return {};
  const items = productsByDesigner(slug);
  const min = Math.min(...items.map((p) => p.price));
  return {
    title: `Dans l'esprit de ${d.name} — ${d.count} parfums`,
    description: `${d.count} parfums de nos maisons orientales dont l'accord évoque les créations ${d.name}. Dès ${formatPrice(min)}, livraison partout au Maroc. Équivalences indiquées en toute transparence.`,
    alternates: { canonical: `/inspirations/${d.slug}` },
  };
}

export default async function DesignerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await pageLocale();
  const d = getDesigner(slug);
  if (!d) notFound();

  const items = productsByDesigner(slug).sort((a, b) => b.rating - a.rating);
  const hero = items[0];
  const min = Math.min(...items.map((p) => p.price));
  const others = designers.filter((x) => x.slug !== slug).slice(0, 6);

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Dans l'esprit de ${d.name}`,
    url: `${SITE.url}/inspirations/${d.slug}`,
    numberOfItems: items.length,
    itemListElement: items.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}/parfum/${p.slug}`,
      name: p.name,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* En-tête */}
      <section className="relative overflow-hidden bg-forest-deep">
        <Image
          src={hero.images.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/80 to-forest-deep/40" />

        <div className="shell relative pb-16 pt-10 lg:pb-24 lg:pt-14">
          <Breadcrumbs
            tone="light"
            items={[
              { label: "Accueil", href: "/" },
              { label: "Inspirations", href: "/inspirations" },
              { label: d.name },
            ]}
          />

          <Reveal className="mt-12">
            <p className="eyebrow text-gold-light">Dans l&apos;esprit de</p>
            <h1 className="mt-4 text-d1 leading-[0.95] text-cream">{d.name}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream/62">
              {d.count} création{d.count > 1 ? "s" : ""} de nos maisons orientales dont
              l&apos;accord principal évoque l&apos;univers {d.name}. Des parfums
              originaux, avec leurs propres formules.
            </p>

            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-3 text-2xs uppercase tracking-[0.18em] text-cream/45">
              <span>{items.length} références</span>
              <span className="text-gold">◆</span>
              {PRICES_PUBLISHED && (
                <>
                  <span>dès {formatPrice(min)}</span>
                  <span className="text-gold">◆</span>
                </>
              )}
              <span>
                {new Set(items.map((p) => p.house)).size} maison
                {new Set(items.map((p) => p.house)).size > 1 ? "s" : ""}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mise en avant */}
      <section className="section bg-ivory">
        <div className="shell">
          <Reveal>
            <div className="grid gap-10 border border-forest/10 bg-cream/40 p-6 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16 lg:p-12">
              <div className="overflow-hidden bg-cream">
                <Image
                  src={hero.images.compare}
                  alt={`${hero.name} présenté face à ${hero.inspiredBy}`}
                  width={1400}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="w-full object-cover"
                />
              </div>
              <div>
                <p className="eyebrow">Notre recommandation</p>
                <h2 className="mt-3 text-d4">{hero.name}</h2>
                <p className="mt-2 text-sm text-muted">
                  {getHouse(hero.house)?.name} · {hero.familyLabel} ·{" "}
                  {hero.concentrationLabel}
                </p>
                <div className="mt-4">
                  <Rating value={hero.rating} count={hero.reviewCount} />
                </div>
                <p className="mt-5 text-base leading-relaxed text-muted">
                  Dans l&apos;esprit de <strong className="font-normal text-forest-deep">{hero.inspiredBy}</strong>.
                  C&apos;est celui que nous faisons sentir en premier quand on nous demande
                  une alternative {d.name} — le départ est troublant de proximité, le fond
                  plus oriental.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <span className="tnum font-display text-[2rem] leading-none text-forest">
                    {formatPrice(hero.price)}
                  </span>
                  <ButtonLink
                    href={localePath(locale, `/parfum/${hero.slug}`)}
                    icon={<IconArrowRight width={15} height={15} />}
                  >
                    Voir la fiche
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Toutes les interprétations */}
      <section className="pb-[var(--spacing-section)]">
        <div className="shell">
          <Reveal>
            <h2 className="text-d3">
              Toutes nos{" "}
              <span className="display-italic text-gold-dark">interprétations</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-muted">
              Chaque fiche précise la maison créatrice et la référence olfactive
              correspondante.
            </p>
          </Reveal>

          <ProductGrid products={items} className="mt-12" />
        </div>
      </section>

      {/* Autres marques */}
      <section className="border-t border-forest/10 bg-cream/45 py-16">
        <div className="shell">
          <p className="eyebrow">Explorer ailleurs</p>
          <h2 className="mt-3 text-d4">D&apos;autres marques de créateurs</h2>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={localePath(locale, `/inspirations/${o.slug}`)}
                  className="inline-flex h-10 items-center gap-2 rounded-pill border border-forest/15 px-5 text-sm text-ink-soft transition-colors duration-400 hover:border-forest hover:bg-forest hover:text-cream"
                >
                  {o.name}
                  <span className="tnum text-2xs opacity-60">{o.count}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ButtonLink
              href={localePath(locale, "/inspirations")}
              variant="outline"
              icon={<IconArrowRight width={15} height={15} />}
            >
              Les {designers.length} marques
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
