import type { Metadata } from "next";
import Image from "next/image";
import { bestSellers, getProducts, products } from "@/lib/catalog";
import { localePath } from "@/lib/locale";
import { CONTACT, SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { PackCard } from "@/components/promo/PromoBlocks";
import { ProductRail } from "@/components/product/ProductRail";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight, IconGift, IconMail, IconWhatsapp } from "@/components/ui/Icons";
import { Breadcrumbs, SectionHeading } from "@/components/ui/misc";
import { ParallaxMedia, Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Coffrets cadeaux",
  description:
    "Coffrets et duos de parfums prêts à offrir. Emballage soigné offert, mot écrit à la main, prix masqué sur le bon de livraison. Livraison partout au Maroc.",
  alternates: { canonical: "/coffrets" },
};

const BOXES = [
  {
    slug: "coffret-elle",
    title: "Le Coffret Elle",
    text: "Deux facettes d'une même élégance : une florale lumineuse pour le jour, une gourmande enveloppante pour le soir.",
    items: ["samah-pearl", "angelique-vanilla"],
    saving: 130,
  },
  {
    slug: "coffret-lui",
    title: "Le Coffret Lui",
    text: "Un aromatique net pour le bureau, un ambré profond pour tout le reste. Le vestiaire olfactif minimum viable.",
    items: ["bleu-absolu", "imperial-noir"],
    saving: 130,
  },
  {
    slug: "coffret-decouverte",
    title: "Le Coffret Découverte",
    text: "Trois familles pour comprendre ce que l'on aime. Le cadeau idéal quand on ne connaît pas les goûts de la personne.",
    items: ["samah-ruby", "prive-gold", "elyssia-aura"],
    saving: 250,
  },
  {
    slug: "coffret-oud",
    title: "Le Coffret Oud",
    text: "Pour les amateurs de matières nobles : deux interprétations du oud, l'une fumée, l'autre florale.",
    items: ["goodness-oud-greatness", "al-mukhtalif-signature"],
    saving: 150,
  },
  {
    slug: "coffret-duo",
    title: "Le Coffret Duo",
    text: "Deux signatures pensées pour se répondre — l'une pour elle, l'autre pour lui. Le cadeau de couple.",
    items: ["prive-rose", "prive-noir"],
    saving: 140,
  },
  {
    slug: "coffret-prestige",
    title: "Le Coffret Prestige",
    text: "Nos trois extraits les plus travaillés, dans un écrin de présentation. Pour les grandes occasions.",
    items: ["golden-elixir-reserve", "prive-mystique-noir", "samah-royale"],
    saving: 320,
  },
];

const SERVICES = [
  ["Emballage offert", "Papier de soie, ruban et boîte rigide — sans supplément, sur toute commande."],
  ["Mot écrit à la main", "Vous rédigez le message au moment de la commande, nous le calligraphions."],
  ["Prix masqué", "Aucun montant n'apparaît sur le bon de livraison ni sur le colis."],
  ["Échange facilité", "Si le parfum ne convient pas, la personne peut l'échanger sous 14 jours, flacon scellé."],
];

export default async function CoffretsPage() {
  const locale = await pageLocale();
  const gifts = products.filter((p) => p.status !== "soon" && p.rating >= 4.5).slice(0, 8);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Coffrets cadeaux — Achraf Parfum",
    url: `${SITE.url}/coffrets`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Coffrets" }]} />
      </div>

      {/* En-tête */}
      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <p className="eyebrow">L&apos;art d&apos;offrir</p>
          <h1 className="mt-4 max-w-4xl text-d1 leading-[0.95]">
            Coffrets <span className="display-italic text-gold-dark">cadeaux</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            Offrir un parfum, c&apos;est offrir une idée de quelqu&apos;un. Nos coffrets
            réduisent le risque : plusieurs flacons, plusieurs chances de tomber juste — et
            un échange toujours possible.
          </p>
        </Reveal>
      </section>

      {/* Visuel */}
      <ParallaxMedia className="relative max-h-[58vh] overflow-hidden">
        <Image
          src="/img/products/samah-royale/hero.jpg"
          alt="Coffret de parfums Achraf Parfum"
          width={2000}
          height={1000}
          priority
          sizes="100vw"
          className="ratio-cinema w-full object-cover"
        />
      </ParallaxMedia>

      {/* Services */}
      <section className="border-b border-forest/10 bg-cream/40 py-14">
        <div className="shell">
          <Stagger className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map(([t, b]) => (
              <StaggerItem key={t}>
                <p className="font-display text-[1.3rem] font-light text-forest">{t}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Coffrets */}
      <section className="section bg-ivory">
        <div className="shell">
          <Reveal>
            <SectionHeading
              kicker="Nos compositions"
              title={
                <>
                  Six coffrets, six{" "}
                  <span className="display-italic text-gold-dark">intentions</span>
                </>
              }
              intro="Chaque association a été pensée par nos conseillers — jamais au hasard, jamais pour écouler du stock."
            />
          </Reveal>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BOXES.map((b, i) => {
              const items = getProducts(b.items);
              if (items.length === 0) return null;
              return (
                <Reveal key={b.slug} delay={(i % 3) * 0.08}>
                  <PackCard title={b.title} text={b.text} items={items} saving={b.saving} />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Composer soi-même */}
      <section className="section bg-forest-deep text-cream">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <IconGift width={34} height={34} strokeWidth={0.85} className="text-gold" />
            <h2 className="mt-7 text-d3 text-cream">
              Ou composez le{" "}
              <span className="display-italic text-gold-light">vôtre</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/62">
              Choisissez deux ou trois parfums dans le catalogue, cochez « c&apos;est un
              cadeau » au moment de la commande : nous nous occupons de l&apos;emballage et
              du mot. Aucun supplément.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/45">
              Vous hésitez sur les goûts de la personne ? Écrivez-nous : nous composons une
              sélection sur mesure selon ce que vous savez d&apos;elle — son style, ses
              parfums précédents, la saison.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink
                href={localePath(locale, "/boutique")}
                variant="gold"
                icon={<IconArrowRight width={15} height={15} />}
              >
                Composer mon coffret
              </ButtonLink>
              <a
                href={`${CONTACT.whatsapp}?text=${encodeURIComponent("Bonjour, j'aimerais un conseil pour un coffret cadeau.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 border border-cream/30 px-7 text-2xs uppercase tracking-[0.16em] text-cream transition-colors duration-500 hover:bg-cream hover:text-forest-deep"
              >
                <IconWhatsapp width={16} height={16} />
                Demander conseil
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/img/products/abeer/card.jpg"
                alt=""
                width={600}
                height={750}
                sizes="(max-width: 1024px) 45vw, 24vw"
                className="ratio-bottle w-full object-cover"
              />
              <Image
                src="/img/products/prive-pink/card.jpg"
                alt=""
                width={600}
                height={750}
                sizes="(max-width: 1024px) 45vw, 24vw"
                className="ratio-bottle mt-12 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Valeurs sûres */}
      <section className="section bg-ivory">
        <div className="shell">
          <Reveal>
            <SectionHeading
              align="between"
              kicker="Valeurs sûres"
              title={
                <>
                  Les parfums qui{" "}
                  <span className="display-italic text-gold-dark">plaisent à tous</span>
                </>
              }
              intro="Notes les plus consensuelles du catalogue — quand on ne veut vraiment pas se tromper."
              action={
                <ButtonLink
                  href={localePath(locale, "/boutique?tri=note")}
                  variant="outline"
                  icon={<IconArrowRight width={15} height={15} />}
                >
                  Les mieux notés
                </ButtonLink>
              }
            />
          </Reveal>
          <ProductRail products={gifts.length ? gifts : bestSellers.slice(0, 8)} className="mt-14" />
        </div>
      </section>

      {/* Cartes cadeaux */}
      <section className="border-t border-forest/10 bg-cream/45 py-16">
        <div className="shell flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="eyebrow">Vraiment indécis ?</p>
            <h2 className="mt-3 text-d4">La carte cadeau</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Un montant libre, valable un an sur tout le catalogue et en boutique. Envoyée
              par e-mail ou remise dans un écrin. Écrivez-nous pour la commander.
            </p>
          </div>
          <a
            href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Commande d'une carte cadeau")}`}
            className="inline-flex h-12 items-center gap-2.5 bg-forest px-7 text-2xs uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-deep"
          >
            <IconMail width={16} height={16} />
            Commander une carte cadeau
          </a>
        </div>
      </section>
    </>
  );
}
