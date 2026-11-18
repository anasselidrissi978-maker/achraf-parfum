import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getHouse, houses, productsByHouse } from "@/lib/catalog";
import { HOUSE_COVER, HOUSE_COVER_ALT } from "@/lib/covers";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { localizedPageUrl } from "@/lib/seo";
import { pageLocale } from "@/lib/server-locale";
import { HouseHero } from "@/components/house/HouseHero";
import { ShopClient } from "@/components/shop/ShopClient";
import { ProductGrid } from "@/components/product/ProductCard";
import { ProductRail } from "@/components/product/ProductRail";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

// La page lit la locale depuis les en-têtes de la requête. La générer en SSG
// avec une liste de maisons vide provoque DYNAMIC_SERVER_USAGE sur Vercel.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const h = getHouse(slug);
  if (!h) return {};
  const locale = await pageLocale();
  const n = productsByHouse(slug).length;
  return {
    title: `${h.name} — ${h.tagline}`,
    description: `${h.short} ${n} parfums ${h.name} disponibles chez Achraf Parfum, livrés partout au Maroc.`,
    openGraph: {
      url: localizedPageUrl(locale, `/maisons/${h.slug}`),
      title: `${h.name} · Achraf Parfum`,
      description: h.short,
    },
  };
}

export default async function HousePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const house = getHouse(slug);
  if (!house) notFound();
  const locale = await pageLocale();

  const items = productsByHouse(slug);
  const best = [...items].sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount).slice(0, 8);
  const others = houses.filter((h) => h.slug !== slug);
  const a = house.ambience;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: house.name,
    description: house.short,
    url: `${SITE.url}/maisons/${house.slug}`,
    foundingDate: house.founded,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <HouseHero house={house} cover={HOUSE_COVER[slug] ?? HOUSE_COVER.riiffs} count={items.length} />

      {/* Récit — reste dans l'ambiance de la maison */}
      <section
        className="ambience section"
        style={
          {
            "--amb-bg": a.bg,
            "--amb-surface": a.surface,
            "--amb-fg": a.fg,
            "--amb-accent": a.accent,
            "--amb-accent-soft": a.accentSoft,
          } as React.CSSProperties
        }
      >
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <Reveal>
            <p
              className="text-2xs font-medium uppercase tracking-[0.24em]"
              style={{ color: a.accent }}
            >
              L&apos;histoire
            </p>
            <h2 className="mt-4 text-d3" style={{ color: "var(--amb-fg)" }}>
              Ce qui fait{" "}
              <span className="display-italic" style={{ color: a.accent }}>
                {house.name}
              </span>
            </h2>
            <p
              className="mt-8 text-lg leading-relaxed"
              style={{ color: "var(--amb-muted)" }}
            >
              {house.story}
            </p>
            <p
              className="mt-8 border-l pl-6 text-base leading-relaxed"
              style={{ borderColor: a.accent + "66", color: "var(--amb-muted)" }}
            >
              <strong className="font-medium" style={{ color: "var(--amb-fg)" }}>
                Signature —{" "}
              </strong>
              {house.signature}
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-6">
              {[
                ["Origine", house.origin],
                ["Fondée en", house.founded],
                ["Au catalogue", `${items.length} parfums`],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt
                    className="text-2xs uppercase tracking-[0.16em]"
                    style={{ color: "var(--amb-muted)" }}
                  >
                    {k}
                  </dt>
                  <dd className="mt-1.5 text-sm" style={{ color: "var(--amb-fg)" }}>
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden">
                <Image
                  src={HOUSE_COVER[slug] ?? HOUSE_COVER.riiffs}
                  alt={`${house.name}, sélection de parfums`}
                  width={700}
                  height={900}
                  sizes="(max-width: 1024px) 45vw, 26vw"
                  className="ratio-editorial w-full object-cover"
                />
              </div>
              <div className="mt-12 overflow-hidden">
                <Image
                  src={HOUSE_COVER_ALT[slug] ?? HOUSE_COVER_ALT.riiffs}
                  alt={`${house.name}, univers olfactif`}
                  width={700}
                  height={900}
                  sizes="(max-width: 1024px) 45vw, 26vw"
                  className="ratio-editorial w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Sélection */}
        {best.length > 0 && (
          <div className="shell mt-24">
            <Reveal>
              <p
                className="text-2xs font-medium uppercase tracking-[0.24em]"
                style={{ color: a.accent }}
              >
                Les essentiels
              </p>
              <h2 className="mt-3 text-d4" style={{ color: "var(--amb-fg)" }}>
                Par où commencer
              </h2>
            </Reveal>
            <div className="mt-10 rounded-sm bg-ivory p-6 lg:p-10">
              <ProductRail products={best} showInspiration />
            </div>
          </div>
        )}
      </section>

      {/* Catalogue complet, filtrable */}
      <section className="bg-ivory pt-4">
        <div className="shell pt-14">
          <h2 className="text-d3">
            Toute la collection{" "}
            <span className="display-italic text-gold-dark">{house.name}</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted">
            {items.length} références disponibles. Filtrez par famille olfactive, genre ou
            budget.
          </p>
        </div>
        {/* Le fallback est rendu dans le HTML statique — les produits restent indexables. */}
        <Suspense
          fallback={
            <div className="shell py-12">
              <ProductGrid products={items.slice(0, 16)} priorityCount={0} />
            </div>
          }
        >
          <ShopClient allProducts={items} lockedHouse={slug} />
        </Suspense>
      </section>

      {/* Autres maisons */}
      <section className="section border-t border-forest/10 bg-cream/45">
        <div className="shell">
          <p className="eyebrow">Poursuivre</p>
          <h2 className="mt-3 text-d4">Les autres maisons</h2>
          <ul className="mt-10 grid gap-px bg-forest/10 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((h) => (
              <li key={h.slug}>
                <Link
                  href={localePath(locale, `/maisons/${h.slug}`)}
                  className="group relative flex h-full flex-col justify-end overflow-hidden bg-ivory p-7"
                  style={{ minHeight: "15rem" }}
                >
                  <Image
                    src={HOUSE_COVER[h.slug] ?? HOUSE_COVER.riiffs}
                    alt={`${h.name}, maison de parfum`}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover opacity-0 transition-opacity duration-[1.2s] ease-[var(--ease-expo)] group-hover:opacity-30"
                  />
                  <div className="relative">
                    <p className="text-2xs uppercase tracking-[0.18em] text-gold-dark">
                      {h.origin}
                    </p>
                    <p className="mt-2 font-display text-[1.6rem] font-light text-forest-deep">
                      {h.name}
                    </p>
                    <p className="mt-2 text-sm leading-snug text-muted">{h.tagline}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex justify-center">
            <ButtonLink
              href={localePath(locale, "/maisons")}
              variant="outline"
              icon={<IconArrowRight width={15} height={15} />}
            >
              Toutes les maisons
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
