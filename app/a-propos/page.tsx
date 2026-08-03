import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { houses, products } from "@/lib/catalog";
import { HOUSE_COVER } from "@/lib/covers";
import { CONTACT, SITE } from "@/lib/nav";
import { ButtonLink } from "@/components/ui/Button";
import {
  IconArrowRight,
  IconDroplet,
  IconLeaf,
  IconPin,
  IconShield,
} from "@/components/ui/Icons";
import { Crown } from "@/components/ui/Logo";
import { Breadcrumbs } from "@/components/ui/misc";
import { RuleGold } from "@/components/ui/primitives";
import { CountUp, ParallaxMedia, Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "À propos — notre histoire",
  description:
    "Achraf Parfum, maison de parfums à Casablanca. Notre histoire, nos valeurs, notre manière de sélectionner : nous ne référençons que ce que nous portons nous-mêmes.",
  alternates: { canonical: "/a-propos" },
};

const VALUES = [
  {
    icon: IconShield,
    title: "La transparence avant la vente",
    body: "Nous indiquons qui a créé chaque parfum et à quoi il se rapproche. Nous ne laissons jamais croire qu'un flacon est ce qu'il n'est pas. C'est plus lent à vendre, mais on ne le vend qu'une fois pour de mauvaises raisons.",
  },
  {
    icon: IconDroplet,
    title: "Testé, pas seulement acheté",
    body: "Chaque référence est portée une semaine complète par un membre de l'équipe avant d'entrer au catalogue. Les notes de tenue et de projection que vous lisez sont les nôtres, pas celles du fournisseur.",
  },
  {
    icon: IconLeaf,
    title: "Le conseil plutôt que le volume",
    body: "Si un parfum ne vous correspond pas, nous vous le disons — quitte à ne rien vendre ce jour-là. Notre chiffre d'affaires vient des clients qui reviennent, pas de ceux qui passent une fois.",
  },
];

const TIMELINE = [
  ["2019", "Une passion, un carnet", "Achraf commence à importer quelques flacons pour ses proches. Le carnet de notes olfactives qui deviendra notre base de données existe déjà."],
  ["2021", "La première boutique", "Ouverture d'un local de 18 m² à Gauthier. On y sent avant d'acheter — c'était l'idée fondatrice, elle n'a pas bougé."],
  ["2023", "Cinq maisons partenaires", "Accords directs avec RiiFFS, Nusuk et Riviera de Milán. Fin des intermédiaires, début de la traçabilité complète."],
  ["2025", "La livraison partout au Maroc", "Casablanca, Rabat, Marrakech, Tanger, Fès… le catalogue devient accessible dans tout le pays sous 72 heures."],
  ["2026", "Le catalogue en ligne", "Ce site. Toutes les fiches, toutes les références olfactives, tous les avis — la boutique, sans les murs."],
];

export default function AProposPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `À propos — ${SITE.name}`,
    url: `${SITE.url}/a-propos`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "À propos" }]} />
      </div>

      {/* Manifeste */}
      <section className="shell py-16 lg:py-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Crown className="h-6" />
          </div>
          <p className="eyebrow mt-8">Depuis 2019 · Casablanca</p>
          <h1 className="mt-6 text-d1 leading-[0.95]">
            Le parfum ne se vend pas.
            <br />
            <span className="display-italic text-gold-dark">Il se transmet.</span>
          </h1>
          <p className="mx-auto mt-9 max-w-2xl text-lg leading-relaxed text-muted">
            Nous avons commencé avec dix flacons et un carnet de notes. Aujourd&apos;hui,
            {" "}{products.length} références et cinq maisons partenaires — mais la méthode
            n&apos;a pas changé : on sent, on discute, on conseille. Le reste suit.
          </p>
        </Reveal>
      </section>

      {/* Image large */}
      <ParallaxMedia className="relative max-h-[62vh] overflow-hidden">
        <Image
          src="/img/products/goodness-oud-roses/hero.jpg"
          alt="Flacons de la sélection Achraf Parfum"
          width={2000}
          height={1000}
          sizes="100vw"
          className="ratio-cinema w-full object-cover"
        />
      </ParallaxMedia>

      {/* Chiffres */}
      <section className="border-b border-forest/10 bg-cream/40 py-16">
        <div className="shell">
          <Stagger className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {[
              [products.length, "", "références au catalogue"],
              [houses.length, "", "maisons partenaires"],
              [4200, "+", "commandes livrées"],
              [7, " ans", "de sélection"],
            ].map(([n, suf, label]) => (
              <StaggerItem key={label as string} className="text-center">
                <p className="font-display text-[2.75rem] font-light leading-none text-forest">
                  <CountUp to={n as number} suffix={suf as string} />
                </p>
                <p className="mt-3 text-2xs uppercase tracking-[0.18em] text-muted">
                  {label as string}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Histoire */}
      <section className="section bg-ivory">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">Notre histoire</p>
            <h2 className="mt-4 text-d3">
              Sept ans, cinq{" "}
              <span className="display-italic text-gold-dark">étapes</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Rien de spectaculaire — juste une accumulation lente d&apos;essais, de
              conversations et de flacons qu&apos;on a refusé de référencer.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ol className="space-y-0">
              {TIMELINE.map(([year, title, body], i) => (
                <li
                  key={year}
                  className="relative border-l border-forest/15 pb-10 pl-8 last:pb-0"
                >
                  <span className="absolute -left-[5px] top-2 size-2.5 rotate-45 bg-gold" />
                  <p className="tnum font-display text-[1.6rem] font-light leading-none text-gold-dark">
                    {year}
                  </p>
                  <h3 className="mt-2.5 font-display text-[1.35rem] font-light">{title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Valeurs */}
      <section className="section bg-forest-deep text-cream">
        <div className="shell">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-gold-light">Nos valeurs</p>
            <h2 className="mt-4 text-d3 text-cream">
              Trois règles qu&apos;on ne{" "}
              <span className="display-italic text-gold-light">négocie pas</span>
            </h2>
          </Reveal>

          <Stagger className="mt-16 grid gap-12 lg:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title}>
                <Icon width={30} height={30} strokeWidth={0.85} className="text-gold" />
                <h3 className="mt-6 font-display text-[1.5rem] font-light text-cream">
                  {title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-cream/60">{body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-ivory">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow">Notre mission</p>
            <h2 className="mt-4 text-d4">
              Rendre la belle parfumerie accessible — sans mentir sur ce qu&apos;elle est
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Un parfum de créateur coûte entre 1 500 et 4 000 dirhams au Maroc. Pour
              beaucoup, c&apos;est un budget qu&apos;on ne met pas dans un flacon. Les
              maisons orientales proposent des compositions d&apos;une qualité réelle à un
              cinquième du prix. Notre travail, c&apos;est de trier — et de le dire
              honnêtement.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="eyebrow">Notre vision</p>
            <h2 className="mt-4 text-d4">
              Que « parfum oriental » cesse d&apos;être un second choix
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              La parfumerie du Golfe a mille ans d&apos;avance sur l&apos;Occident en
              matière d&apos;oud, d&apos;ambre et de résines. Elle mérite d&apos;être
              présentée comme telle : pas comme une alternative bon marché, mais comme une
              tradition qui a ses propres chefs-d&apos;œuvre.
            </p>
          </Reveal>
        </div>

        <RuleGold className="shell mt-20" />
      </section>

      {/* Maisons */}
      <section className="pb-[var(--spacing-section)]">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Nos partenaires</p>
            <h2 className="mt-3 text-d3">
              Les maisons que nous{" "}
              <span className="display-italic text-gold-dark">représentons</span>
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-px bg-forest/10 sm:grid-cols-2 lg:grid-cols-5">
            {houses.map((h) => (
              <li key={h.slug}>
                <Link
                  href={`/maisons/${h.slug}`}
                  className="group relative flex min-h-[16rem] flex-col justify-end overflow-hidden bg-ivory p-6"
                >
                  <Image
                    src={HOUSE_COVER[h.slug] ?? HOUSE_COVER.riiffs}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 20vw"
                    className="object-cover opacity-0 transition-opacity duration-[1.2s] ease-[var(--ease-expo)] group-hover:opacity-30"
                  />
                  <div className="relative">
                    <p className="text-2xs uppercase tracking-[0.16em] text-gold-dark">
                      {h.origin}
                    </p>
                    <p className="mt-2 font-display text-[1.45rem] font-light text-forest-deep">
                      {h.name}
                    </p>
                    <p className="mt-1.5 text-2xs leading-snug text-muted">{h.tagline}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Boutique */}
      <section className="border-t border-forest/10 bg-cream/45 py-[var(--spacing-section)]">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <p className="eyebrow">La boutique</p>
            <h2 className="mt-4 text-d3">
              Venez <span className="display-italic text-gold-dark">sentir</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Tout notre catalogue est disponible à l&apos;essai. Prenez le temps : le
              parfum change en trente minutes, et c&apos;est à ce moment-là qu&apos;on sait
              vraiment. Nous n&apos;avons jamais pressé personne.
            </p>

            <dl className="mt-9 space-y-4 text-sm">
              <div className="flex gap-3.5">
                <IconPin width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
                <div>
                  <dt className="sr-only">Adresse</dt>
                  <dd className="text-forest-deep">{CONTACT.address}</dd>
                </div>
              </div>
              <div className="flex gap-3.5">
                <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" />
                <div>
                  <dt className="sr-only">Horaires</dt>
                  <dd className="text-muted">{CONTACT.hours}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" icon={<IconArrowRight width={15} height={15} />}>
                Nous rendre visite
              </ButtonLink>
              <ButtonLink href="/boutique" variant="outline">
                Voir le catalogue
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/img/products/prive-gold/card.jpg"
                alt=""
                width={600}
                height={750}
                sizes="(max-width: 1024px) 45vw, 24vw"
                className="ratio-bottle w-full object-cover"
              />
              <Image
                src="/img/products/samah-ruby/card.jpg"
                alt=""
                width={600}
                height={750}
                sizes="(max-width: 1024px) 45vw, 24vw"
                className="ratio-bottle mt-10 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
