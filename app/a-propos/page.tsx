import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { houses, products } from "@/lib/catalog";
import { HOUSE_COVER } from "@/lib/covers";
import { localePath } from "@/lib/locale";
import { CONTACT, SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { aboutCopy } from "@/lib/translation";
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

const VALUE_ICONS = [IconShield, IconDroplet, IconLeaf];

export default async function AProposPage() {
  const locale = await pageLocale();
  const c = aboutCopy;
  const tr = (obj: { fr: string; ar: string }) => obj[locale];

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
        <Breadcrumbs items={[
          { label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" },
          { label: locale === "ar" ? "من نحن" : "À propos" },
        ]} />
      </div>

      {/* Manifeste */}
      <section className="shell py-16 lg:py-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Crown className="h-6" />
          </div>
          <p className="eyebrow mt-8">{tr(c.since)}</p>
          <h1 className="mt-6 text-d1 leading-[0.95]">
            {tr(c.manifestLead)}
            <br />
            <span className="display-italic text-gold-dark">{tr(c.manifestAccent)}</span>
          </h1>
          <p className="mx-auto mt-9 max-w-2xl text-lg leading-relaxed text-muted">
            {tr(c.manifestBody)}{" "}{products.length}{" "}{tr(c.manifestBodyEnd)}
          </p>
        </Reveal>
      </section>

      {/* Image large */}
      <ParallaxMedia className="relative max-h-[62vh] overflow-hidden">
        <Image
          src="/img/products/samah-onyx/hero.jpg"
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
              [products.length, "", tr(c.counters.refs)],
              [houses.length, "", tr(c.counters.houses)],
              [4200, "+", tr(c.counters.orders)],
              [7, locale === "ar" ? " سنوات" : " ans", tr(c.counters.years)],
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
            <p className="eyebrow">{tr(c.historyKicker)}</p>
            <h2 className="mt-4 text-d3">
              {tr(c.historyLead)}{" "}
              <span className="display-italic text-gold-dark">{tr(c.historyAccent)}</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              {tr(c.historyBody)}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ol className="space-y-0">
              {c.timeline.map((item) => (
                <li
                  key={item.year}
                  className="relative border-l border-forest/15 pb-10 pl-8 last:pb-0"
                >
                  <span className="absolute -left-[5px] top-2 size-2.5 rotate-45 bg-gold" />
                  <p className="tnum font-display text-[1.6rem] font-light leading-none text-gold-dark">
                    {item.year}
                  </p>
                  <h3 className="mt-2.5 font-display text-[1.35rem] font-light">{tr(item.title)}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{tr(item.body)}</p>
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
            <p className="eyebrow text-gold-light">{tr(c.valuesKicker)}</p>
            <h2 className="mt-4 text-d3 text-cream">
              {tr(c.valuesLead)}{" "}
              <span className="display-italic text-gold-light">{tr(c.valuesAccent)}</span>
            </h2>
          </Reveal>

          <Stagger className="mt-16 grid gap-12 lg:grid-cols-3">
            {c.values.map((v, i) => {
              const Icon = VALUE_ICONS[i];
              return (
                <StaggerItem key={i}>
                  <Icon width={30} height={30} strokeWidth={0.85} className="text-gold" />
                  <h3 className="mt-6 font-display text-[1.5rem] font-light text-cream">
                    {tr(v.title)}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-cream/60">{tr(v.body)}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-ivory">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow">{tr(c.missionKicker)}</p>
            <h2 className="mt-4 text-d4">{tr(c.missionTitle)}</h2>
            <p className="mt-6 text-base leading-relaxed text-muted">{tr(c.missionBody)}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="eyebrow">{tr(c.visionKicker)}</p>
            <h2 className="mt-4 text-d4">{tr(c.visionTitle)}</h2>
            <p className="mt-6 text-base leading-relaxed text-muted">{tr(c.visionBody)}</p>
          </Reveal>
        </div>

        <RuleGold className="shell mt-20" />
      </section>

      {/* Maisons */}
      <section className="pb-[var(--spacing-section)]">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">{tr(c.partnersKicker)}</p>
            <h2 className="mt-3 text-d3">
              {tr(c.partnersLead)}{" "}
              <span className="display-italic text-gold-dark">{tr(c.partnersAccent)}</span>
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-px bg-forest/10 sm:grid-cols-2 lg:grid-cols-5">
            {houses.map((h) => (
              <li key={h.slug}>
                <Link
                  href={localePath(locale, `/maisons/${h.slug}`)}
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
            <p className="eyebrow">{tr(c.storeKicker)}</p>
            <h2 className="mt-4 text-d3">
              {tr(c.storeLead)}{" "}
              <span className="display-italic text-gold-dark">{tr(c.storeAccent)}</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">{tr(c.storeBody)}</p>

            <dl className="mt-9 space-y-4 text-sm">
              <div className="flex gap-3.5">
                <IconPin width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
                <div>
                  <dt className="sr-only">{locale === "ar" ? "العنوان" : "Adresse"}</dt>
                  <dd className="text-forest-deep">{CONTACT.address}</dd>
                </div>
              </div>
              <div className="flex gap-3.5">
                <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" />
                <div>
                  <dt className="sr-only">{locale === "ar" ? "ساعات العمل" : "Horaires"}</dt>
                  <dd className="text-muted">{CONTACT.hours}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={localePath(locale, "/contact")} icon={<IconArrowRight width={15} height={15} />}>
                {tr(c.visitUs)}
              </ButtonLink>
              <ButtonLink href={localePath(locale, "/boutique")} variant="outline">
                {tr(c.seeCatalog)}
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/img/products/prive-mystique-noir/card.jpg"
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
