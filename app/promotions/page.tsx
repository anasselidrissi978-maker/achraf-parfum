import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  comingSoon,
  discountPct,
  getProduct,
  lastPieces,
  onSale,
  products,
} from "@/lib/catalog";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { PRICES_PUBLISHED } from "@/lib/pricing";
import { pageLocale } from "@/lib/server-locale";
import { formatPrice } from "@/lib/utils";
import { FlashDeal, PackCard, PromoCodeCard } from "@/components/promo/PromoBlocks";
import { ProductGrid } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight, IconClock, IconGift, IconSpark } from "@/components/ui/Icons";
import { Breadcrumbs, Countdown, Marquee, SectionHeading } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Promotions & offres limitées",
  description:
    "Offres flash, promotions de la semaine, déstockage et packs exclusifs sur une sélection de parfums. Livraison partout au Maroc, paiement à la livraison.",
  alternates: { canonical: "/promotions" },
};

/** Fin de l'offre flash : ce soir minuit. */
function tonight() {
  const d = new Date();
  d.setHours(23, 59, 59, 0);
  return d.toISOString();
}

function endOfWeek() {
  const d = new Date();
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
  d.setHours(23, 59, 59, 0);
  return d.toISOString();
}

const PACKS = [
  {
    slug: "duo-jour-nuit",
    title: "Le Duo Jour & Nuit",
    text: "Un aromatique lumineux pour la journée, un ambré profond pour le soir. La garde-robe minimale.",
    items: ["bleu-absolu", "imperial-noir"],
    saving: 120,
  },
  {
    slug: "trio-decouverte",
    title: "Le Trio Découverte",
    text: "Trois familles, trois humeurs. Idéal pour comprendre ce que l'on aime vraiment.",
    items: ["samah-ruby", "prive-gold", "elyssia-aura"],
    saving: 240,
  },
  {
    slug: "coffret-couple",
    title: "Le Coffret Duo",
    text: "Deux signatures pensées pour se répondre — l'une pour elle, l'autre pour lui.",
    items: ["samah-pearl", "prive-noir"],
    saving: 160,
  },
];

const CODES = [
  { code: "BIENVENUE10", pct: 10, label: "Première commande", note: "Cumulable avec les promotions en cours." },
  { code: "ACHRAF15", pct: 15, label: "Dès 800 MAD d'achat", note: "Hors coffrets et éditions limitées." },
  { code: "RAMADAN20", pct: 20, label: "Offre exclusive", note: "Durée limitée — quantités réservées." },
];

export default async function PromotionsPage() {
  const locale = await pageLocale();
  const deals = onSale;
  const flash = deals[0];
  const week = deals.slice(1, 5);
  const destock = lastPieces.slice(0, 8);
  const totalSaving = deals.reduce((n, p) => n + ((p.compareAt ?? 0) - p.price), 0);
  const maxOff = Math.max(...deals.map(discountPct));

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Promotions — Achraf Parfum",
    url: `${SITE.url}/promotions`,
    numberOfItems: deals.length,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* En-tête spectaculaire */}
      <section className="relative overflow-hidden bg-[#1a0d10] text-cream">
        <Image
          src={flash.images.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#1a0d10] via-[#1a0d10]/85 to-[#1a0d10]/50" />

        <div className="shell relative pb-14 pt-10 lg:pb-20">
          <Breadcrumbs
            tone="light"
            items={[{ label: "Accueil", href: "/" }, { label: "Promotions" }]}
          />

          <Reveal className="mt-12">
            <p className="eyebrow text-gold-light">Offres en cours</p>
            <h1 className="mt-4 max-w-4xl text-d1 leading-[0.93] text-cream">
              Jusqu&apos;à{" "}
              <span className="display-italic text-gold-light">−{maxOff} %</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/65">
              Des remises réelles sur des références en stock — pas des prix barrés
              inventés. Quand les quantités sont épuisées, l&apos;offre disparaît.
            </p>

            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5">
              {[
                [`${deals.length}`, "parfums en promotion"],
                ...(PRICES_PUBLISHED
                  ? ([[formatPrice(totalSaving), "d'économies cumulées"]] as const)
                  : []),
                [`${destock.length}`, "dernières pièces"],
              ].map(([v, k]) => (
                <div key={k}>
                  <dt className="tnum font-display text-[2.25rem] font-light leading-none text-gold-light">
                    {v}
                  </dt>
                  <dd className="mt-2 text-2xs uppercase tracking-[0.16em] text-cream/45">
                    {k}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Marquee
          items={[
            "Offre flash — ce soir minuit",
            "Livraison partout au Maroc",
            "Dernières pièces",
            "Retrait en magasin",
            "Paiement à la livraison",
          ]}
          className="border-t border-cream/12 py-3.5 text-gold-light"
        />
      </section>

      {/* Offre flash */}
      <section className="section bg-ivory">
        <div className="shell">
          <Reveal>
            <div className="flex items-center gap-3">
              <IconSpark width={18} height={18} className="text-wine" />
              <p className="text-2xs font-medium uppercase tracking-[0.22em] text-wine">
                Offre flash — se termine ce soir
              </p>
            </div>
          </Reveal>
          <FlashDeal product={flash} endsAt={tonight()} className="mt-8" />
        </div>
      </section>

      {/* Promotions de la semaine */}
      {week.length > 0 && (
        <section className="section bg-cream/45">
          <div className="shell">
            <Reveal>
              <SectionHeading
                align="between"
                kicker="Cette semaine"
                title={
                  <>
                    Les promotions de la{" "}
                    <span className="display-italic text-gold-dark">semaine</span>
                  </>
                }
                intro="Sélection renouvelée chaque lundi. Ces prix courent jusqu'à dimanche soir."
                action={
                  <div className="text-right">
                    <p className="text-2xs uppercase tracking-[0.16em] text-muted">
                      Se termine dans
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-2 text-forest">
                      <IconClock width={15} height={15} />
                      <Countdown to={endOfWeek()} compact />
                    </p>
                  </div>
                }
              />
            </Reveal>
            <ProductGrid products={week} className="mt-14" />
          </div>
        </section>
      )}

      {/* Packs exclusifs */}
      <section className="section bg-ivory">
        <div className="shell">
          <Reveal>
            <SectionHeading
              kicker="Packs exclusifs"
              title={
                <>
                  Mieux <span className="display-italic text-gold-dark">ensemble</span>
                </>
              }
              intro="Des associations pensées par nos conseillers — et un tarif qui récompense la constitution d'une vraie garde-robe olfactive."
            />
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {PACKS.map((pack, i) => {
              const items = pack.items.map(getProduct).filter(Boolean) as NonNullable<
                ReturnType<typeof getProduct>
              >[];
              if (items.length === 0) return null;
              return (
                <Reveal key={pack.slug} delay={i * 0.08}>
                  <PackCard
                    title={pack.title}
                    text={pack.text}
                    items={items}
                    saving={pack.saving}
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Codes promo */}
      <section className="section bg-forest-deep text-cream">
        <div className="shell">
          <Reveal className="text-center">
            <p className="eyebrow text-gold-light">Codes promo</p>
            <h2 className="mt-4 text-d3 text-cream">
              À saisir au <span className="display-italic text-gold-light">paiement</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base text-cream/60">
              Cliquez sur un code pour le copier. Un seul code par commande.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {CODES.map((c, i) => (
              <Reveal key={c.code} delay={i * 0.08}>
                <PromoCodeCard {...c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Déstockage */}
      {destock.length > 0 && (
        <section className="section bg-ivory">
          <div className="shell">
            <Reveal>
              <SectionHeading
                align="between"
                kicker="Déstockage"
                title={
                  <>
                    Dernières <span className="display-italic text-gold-dark">pièces</span>
                  </>
                }
                intro="Fins de série et références non réapprovisionnées. Quand c'est parti, c'est parti."
                action={
                  <ButtonLink
                    href={localePath(locale, "/boutique?dispo=1")}
                    variant="outline"
                    icon={<IconArrowRight width={15} height={15} />}
                  >
                    Voir le stock complet
                  </ButtonLink>
                }
              />
            </Reveal>
            <ProductGrid products={destock} className="mt-14" />
          </div>
        </section>
      )}

      {/* Vers coffrets / bientôt */}
      <section className="border-t border-forest/10 bg-cream/45 py-16">
        <div className="shell grid gap-6 sm:grid-cols-2">
          <Link
            href={localePath(locale, "/coffrets")}
            className="group flex items-center gap-5 border border-forest/12 bg-ivory p-7 transition-colors duration-500 hover:border-forest/35"
          >
            <IconGift width={30} height={30} strokeWidth={0.9} className="shrink-0 text-gold-dark" />
            <div>
              <p className="font-display text-[1.4rem] font-light text-forest-deep">
                Coffrets cadeaux
              </p>
              <p className="mt-1 text-sm text-muted">
                Emballage offert, mot personnalisé à la main.
              </p>
            </div>
            <IconArrowRight
              width={18}
              height={18}
              className="ml-auto shrink-0 text-gold-dark transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1"
            />
          </Link>

          <Link
            href={localePath(locale, "/bientot-disponible")}
            className="group flex items-center gap-5 border border-forest/12 bg-ivory p-7 transition-colors duration-500 hover:border-forest/35"
          >
            <IconClock width={30} height={30} strokeWidth={0.9} className="shrink-0 text-gold-dark" />
            <div>
              <p className="font-display text-[1.4rem] font-light text-forest-deep">
                Bientôt disponible
              </p>
              <p className="mt-1 text-sm text-muted">
                {comingSoon.length} arrivages annoncés — réservez le vôtre.
              </p>
            </div>
            <IconArrowRight
              width={18}
              height={18}
              className="ml-auto shrink-0 text-gold-dark transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
