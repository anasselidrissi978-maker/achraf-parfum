import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  crossSell,
  getHouse,
  getProduct,
  products,
  relatedProducts,
  upSell,
} from "@/lib/catalog";
import { faq } from "@/lib/data/faq";
import { reviewsFor } from "@/lib/data/reviews";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { pageLocale } from "@/lib/server-locale";
import { formatDate, formatPrice } from "@/lib/utils";
import { BuyBox, StickyBuy } from "@/components/product/BuyBox";
import { Gallery } from "@/components/product/Gallery";
import { NotesPyramid, ScentFacts, ScentProfile } from "@/components/product/Notes";
import { term } from "@/lib/i18n/scent";
import { ProductRail } from "@/components/product/ProductRail";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Breadcrumbs, SectionHeading } from "@/components/ui/misc";
import { Badge, Rating, RuleGold } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const house = getHouse(p.house);
  const title = `${p.name} — ${house?.name ?? ""} · ${p.concentrationLabel} ${p.size} ml`;
  const priceSuffix = PRICES_PUBLISHED ? ` — ${formatPrice(p.price)}` : "";
  const description = p.inspiredBy
    ? `${p.name}, ${p.familyLabel.toLowerCase()} par ${house?.name}. Dans l'esprit de ${p.inspiredBy} (${p.inspiredHouse}). ${p.size} ml${priceSuffix}. Livraison partout au Maroc.`
    : `${p.name}, ${p.familyLabel.toLowerCase()} par ${house?.name}. ${p.familyDesc} ${p.size} ml${priceSuffix}.`;

  return {
    title,
    description,
    alternates: { canonical: `/parfum/${p.slug}` },
    // L'image de partage est générée par opengraph-image.tsx (fichier voisin).
    openGraph: { title, description, type: "website" },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await pageLocale();
  const p = getProduct(slug);
  if (!p) notFound();

  const house = getHouse(p.house)!;
  const related = relatedProducts(p, 8);
  const cross = crossSell(p, 3);
  const up = upSell(p);
  const reviews = reviewsFor(p.slug, p.reviewCount);
  const productFaq = faq.filter((f) =>
    ["tenue", "authenticite", "inspiration", "application", "conservation"].includes(f.id),
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: [`${SITE.url}${p.images.hero}`, `${SITE.url}${p.images.card}`],
    description: p.familyDesc,
    sku: p.slug,
    brand: { "@type": "Brand", name: house.name },
    category: `Parfum ${p.gender}`,
    offers: {
      "@type": "Offer",
      url: `${SITE.url}/parfum/${p.slug}`,
      priceCurrency: "MAD",
      price: p.price,
      availability:
        p.status === "soon"
          ? "https://schema.org/PreOrder"
          : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: SITE.name },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: p.rating,
      reviewCount: p.reviewCount,
      bestRating: 5,
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      datePublished: r.date,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
      name: r.title,
      reviewBody: r.body,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="shell pt-8">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Boutique", href: "/boutique" },
            { label: house.name, href: `/maisons/${house.slug}` },
            { label: p.name },
          ]}
        />
      </div>

      {/* Achat */}
      <section className="shell grid gap-12 pb-20 pt-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:pt-12">
        <Gallery product={p} />
        <div className="lg:sticky lg:top-32 lg:self-start">
          <BuyBox product={p} />
        </div>
      </section>

      {/* Récit olfactif */}
      <section className="bg-cream/50 py-[var(--spacing-section)]">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">La composition</p>
            <h2 className="mt-4 text-d3">{p.familyLabel}</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">{p.familyDesc}</p>
            <p className="mt-5 text-base leading-relaxed text-muted">
              {storyFor(p.family, p.name, house.name)}
            </p>

            <RuleGold className="my-10" />

            <ScentProfile product={p} />

            <div className="mt-10">
              <ScentFacts product={p} />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border border-forest/10 bg-ivory p-8 lg:p-12">
              <p className="eyebrow">La pyramide olfactive</p>
              <div className="mt-8">
                <NotesPyramid product={p} />
              </div>

              <RuleGold className="my-9" />

              <div className="flex flex-wrap gap-2">
                {p.seasons.map((s) => (
                  <Badge key={s} tone="sage">
                    {term("season", s, locale)}
                  </Badge>
                ))}
                {p.occasions.map((o) => (
                  <Badge key={o} tone="neutral">
                    {term("occasion", o, locale)}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Comparaison + maison */}
      {p.inspiredBy && (
        <section className="section bg-ivory">
          <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal>
              <div className="overflow-hidden bg-cream">
                <Image
                  src={p.images.compare}
                  alt={`${p.name} présenté face à ${p.inspiredBy}`}
                  width={1400}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="eyebrow">Parlons franchement</p>
              <h2 className="mt-4 text-d3">
                {p.name} face à{" "}
                <span className="display-italic text-gold-dark">{p.inspiredBy}</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted">
                {p.name} est une création originale de {house.name}. Son accord principal
                évoque celui de {p.inspiredBy} ({p.inspiredHouse}) — c&apos;est pour cela
                que nous l&apos;indiquons. Mais ce n&apos;est pas une copie : les matières
                premières diffèrent, l&apos;évolution sur peau aussi.
              </p>
              <ul className="mt-7 space-y-3 text-sm text-muted">
                <li className="flex gap-3">
                  <span className="mt-2 size-1 shrink-0 rotate-45 bg-gold" />
                  <span>
                    <strong className="font-medium text-forest-deep">Le départ</strong> est
                    très proche : c&apos;est là que la parenté s&apos;entend le mieux.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 size-1 shrink-0 rotate-45 bg-gold" />
                  <span>
                    <strong className="font-medium text-forest-deep">Le fond</strong> est
                    plus {p.intensity >= 8 ? "dense et résineux" : "doux et poudré"}, dans
                    la tradition orientale.
                  </span>
                </li>
                {PRICES_PUBLISHED && (
                  <li className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 rotate-45 bg-gold" />
                    <span>
                      <strong className="font-medium text-forest-deep">Le prix</strong> :{" "}
                      {formatPrice(p.price)} pour {p.size} ml.
                    </span>
                  </li>
                )}
              </ul>
              {p.inspiredSlug && (
                <ButtonLink
                  href={localePath(locale, `/inspirations/${p.inspiredSlug}`)}
                  variant="outline"
                  className="mt-9"
                  icon={<IconArrowRight width={15} height={15} />}
                >
                  Nos autres {p.inspiredHouse}
                </ButtonLink>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* Vente croisée / montée en gamme */}
      {(cross.length > 0 || up) && (
        <section className="section bg-sage-tint/40">
          <div className="shell">
            <Reveal>
              <SectionHeading
                kicker="Pour aller plus loin"
                title={
                  <>
                    Complétez votre{" "}
                    <span className="display-italic text-gold-dark">garde-robe olfactive</span>
                  </>
                }
                intro="Un parfum ne suffit jamais tout à fait : il faut celui du jour, celui du soir, et celui qu'on garde pour soi."
              />
            </Reveal>

            <div className="mt-14 grid gap-10 lg:grid-cols-[2fr_1fr] lg:gap-16">
              <div className="grid gap-8 sm:grid-cols-3">
                {cross.map((c, i) => (
                  <Reveal key={c.slug} delay={i * 0.08}>
                    <Link href={localePath(locale, `/parfum/${c.slug}`)} className="group block">
                      <div className="overflow-hidden bg-cream">
                        <Image
                          src={c.images.card}
                          alt=""
                          width={500}
                          height={625}
                          sizes="(max-width: 640px) 90vw, 22vw"
                          className="ratio-bottle w-full object-cover transition-transform duration-[1.5s] ease-[var(--ease-expo)] group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-4 text-[0.65rem] uppercase tracking-[0.18em] text-gold-dark">
                        {c.familyLabel}
                      </p>
                      <p className="mt-1 font-display text-[1.25rem] font-light text-forest-deep transition-colors group-hover:text-gold-dark">
                        {c.name}
                      </p>
                      {PRICES_PUBLISHED && (
                        <p className="tnum mt-1 text-sm text-muted">{formatPrice(c.price)}</p>
                      )}
                    </Link>
                  </Reveal>
                ))}
              </div>

              {up && (
                <Reveal delay={0.2}>
                  <aside className="h-full border border-gold/30 bg-gold-pale/35 p-8">
                    <p className="eyebrow">Un cran au-dessus</p>
                    <h3 className="mt-4 font-display text-[1.6rem] font-light leading-tight">
                      {up.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      Même univers, concentration supérieure et tenue plus longue.
                      {PRICES_PUBLISHED && <> Pour {formatPrice(up.price - p.price)} de plus.</>}
                    </p>
                    <div className="mt-6 overflow-hidden bg-cream">
                      <Image
                        src={up.images.card}
                        alt=""
                        width={400}
                        height={500}
                        className="ratio-bottle w-full object-cover"
                      />
                    </div>
                    <ButtonLink
                      href={localePath(locale, `/parfum/${up.slug}`)}
                      variant="outline"
                      block
                      className="mt-6"
                    >
                      Découvrir
                    </ButtonLink>
                  </aside>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Avis */}
      <section className="section bg-ivory">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">Avis vérifiés</p>
            <h2 className="mt-4 text-d3">Ce qu&apos;on en dit</h2>
            <div className="mt-8 flex items-baseline gap-4">
              <span className="font-display text-[3.5rem] font-light leading-none text-forest">
                {p.rating.toFixed(1)}
              </span>
              <div>
                <Rating value={p.rating} size={16} />
                <p className="mt-1 text-2xs text-muted">{p.reviewCount} avis</p>
              </div>
            </div>
            <ul className="mt-8 space-y-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const pct =
                  star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 5 : star === 2 ? 2 : 1;
                return (
                  <li key={star} className="flex items-center gap-3 text-2xs text-muted">
                    <span className="tnum w-3">{star}</span>
                    <span className="text-gold">★</span>
                    <span className="h-px flex-1 bg-forest/12">
                      <span
                        className="block h-px bg-gold"
                        style={{ width: `${pct}%` }}
                      />
                    </span>
                    <span className="tnum w-8 text-right">{pct}%</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="divide-y divide-forest/10 border-y border-forest/10">
              {reviews.map((r) => (
                <li key={r.id} className="py-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Rating value={r.rating} size={14} />
                    <span className="text-2xs text-faint">{formatDate(r.date)}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[1.3rem] font-light">{r.title}</h3>
                  <p className="mt-2.5 text-base leading-relaxed text-muted">{r.body}</p>
                  <p className="mt-3 text-2xs uppercase tracking-[0.16em] text-faint">
                    {r.author} · {r.city}
                    {r.verified && (
                      <span className="ml-2 normal-case tracking-normal text-success">
                        ✓ achat vérifié
                      </span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ produit */}
      <section className="section bg-cream/50">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">Bon à savoir</p>
            <h2 className="mt-4 text-d3">Vos questions</h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Tout ce qu&apos;il faut savoir avant de commander ce parfum.
            </p>
            <Link
              href={localePath(locale, "/faq")}
              className="mt-6 inline-block text-2xs uppercase tracking-[0.2em] text-forest link-underline"
            >
              Toutes les questions →
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion
              items={productFaq.map((f) => ({
                id: f.id,
                title: f.q,
                content: <p>{f.a}</p>,
              }))}
            />
          </Reveal>
        </div>
      </section>

      {/* Similaires */}
      <section className="section bg-ivory">
        <div className="shell">
          <Reveal>
            <SectionHeading
              align="between"
              kicker="Vous aimerez aussi"
              title={
                <>
                  Dans le même <span className="display-italic text-gold-dark">esprit</span>
                </>
              }
              action={
                <ButtonLink
                  href={localePath(locale, `/boutique?famille=${p.family}`)}
                  variant="outline"
                  icon={<IconArrowRight width={15} height={15} />}
                >
                  Toute la famille {p.familyLabel}
                </ButtonLink>
              }
            />
          </Reveal>
          <ProductRail products={related} className="mt-14" />
        </div>
      </section>

      <RecentlyViewed exclude={p.slug} />
      <StickyBuy product={p} />
    </>
  );
}

/** Court récit éditorial dépendant de la famille olfactive. */
function storyFor(family: string, name: string, house: string) {
  const root = family.split("-")[0];
  const map: Record<string, string> = {
    ambree: `${house} travaille l'ambre comme une matière vivante : on la sent respirer, se réchauffer à la peau, puis s'installer pour la soirée. ${name} est de ces parfums qu'on remarque quand quelqu'un quitte la pièce.`,
    boisee: `Le bois, chez ${house}, n'est jamais sec. Il est ciré, poli, presque tiède. ${name} en fait une signature discrète le jour, plus insistante à mesure que les heures passent.`,
    oud: `L'oud est la matière la plus difficile de la parfumerie : trop peu, il disparaît ; trop, il écrase tout. ${name} trouve le point d'équilibre — fumé sans être médicinal, profond sans être lourd.`,
    florale: `Une florale réussie ne sent pas la fleur : elle sent l'idée de la fleur. ${name} construit un bouquet qui reste lisible du premier au dernier moment, sans jamais tourner au savon.`,
    gourmande: `La gourmandise est un exercice à haut risque — il suffit d'un gramme de trop pour tomber dans le sucre. ${name} garde une amertume en fond qui rattrape tout et rend le parfum portable au quotidien.`,
    aquatique: `L'accord marin est la fraîcheur la plus difficile à tenir : elle s'évapore en général en vingt minutes. ${name} l'ancre sur des bois clairs qui la prolongent bien au-delà.`,
    aromatique: `L'aromatique est l'élégance du matin : nette, franche, sans effort apparent. ${name} tient cette ligne toute la journée, avec un fond ambré qui prend le relais en fin d'après-midi.`,
    chypre: `Le chypre est la grammaire classique de la parfumerie française. ${name} en reprend la structure — agrumes en tête, patchouli en fond — avec une rondeur orientale qui lui est propre.`,
    epicee: `Les épices ne se dosent pas, elles se composent. ${name} les fait défiler dans l'ordre : le poivre d'abord, la cannelle ensuite, le cuir pour finir.`,
    fruitee: `Le fruit, mal traité, sent le bonbon. ${name} le maintient juteux et acidulé grâce à un fond ambré qui l'empêche de basculer dans le sirop.`,
    musquee: `Le musc est le parfum de la peau propre — celui qu'on ne remarque pas mais dont on se souvient. ${name} en fait une seconde peau, à porter tous les jours sans y penser.`,
    poudree: `Le poudré évoque immédiatement quelque chose de familier : le sillage d'une grand-mère élégante, une salle de bain d'hôtel ancien. ${name} joue cette carte sans nostalgie appuyée.`,
  };
  return map[root] ?? `${name} est une composition signée ${house}, éprouvée en boutique avant d'être référencée.`;
}
