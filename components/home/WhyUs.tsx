import Link from "next/link";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";
import {
  IconDroplet,
  IconLeaf,
  IconShield,
  IconTruck,
} from "@/components/ui/Icons";
import { CountUp, Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { RuleGold } from "@/components/ui/primitives";

const PILLARS = [
  {
    icon: IconShield,
    title: "Authenticité vérifiée",
    body: "Chaque référence provient directement des maisons ou de leurs distributeurs officiels. Facture et traçabilité disponibles sur demande.",
  },
  {
    icon: IconDroplet,
    title: "Testé avant d'être vendu",
    body: "Nous portons chaque parfum avant de le référencer. Tenue, projection, évolution : ce que nous écrivons, nous l'avons constaté.",
  },
  {
    icon: IconTruck,
    title: "Livré partout au Maroc",
    body: "Expédition depuis notre boutique de Casablanca, Oulfa. Paiement à la livraison accepté, ou retrait sur place.",
  },
  {
    icon: IconLeaf,
    title: "Conseil, pas de vente forcée",
    body: "Si un parfum ne vous correspond pas, nous vous le dirons. Notre métier, c'est de vous faire revenir — pas de vous vendre une fois.",
  },
];

const FIGURES = [
  { n: 77, suffix: "", label: "références en catalogue" },
  { n: 5, suffix: "", label: "maisons partenaires" },
  { n: 4200, suffix: "+", label: "commandes livrées" },
  { n: 98, suffix: " %", label: "clients satisfaits" },
];

export async function WhyUs() {
  const locale = await pageLocale();
  return (
    <section className="section bg-sage-tint/45">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">Pourquoi nous</p>
            <h2 className="mt-4 text-d2">
              La confiance ne se{" "}
              <span className="display-italic text-gold-dark">décrète pas</span>
            </h2>
            <p className="mt-7 text-base leading-relaxed text-muted">
              Le parfum est le seul produit qu&apos;on achète sans pouvoir le sentir en
              ligne. Notre réponse tient en quatre engagements — et une boutique où vous
              pouvez tout essayer.
            </p>
            <Link
              href={localePath(locale, "/a-propos")}
              className="mt-8 inline-block text-2xs uppercase tracking-[0.2em] text-forest link-underline"
            >
              Notre histoire →
            </Link>
          </Reveal>

          <Stagger className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {PILLARS.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title}>
                <div className="flex gap-5">
                  <span className="mt-0.5 shrink-0 text-gold-dark">
                    <Icon width={26} height={26} strokeWidth={0.9} />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.35rem] font-light">{title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <RuleGold className="mt-20" />

        <Stagger className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {FIGURES.map((f) => (
            <StaggerItem key={f.label} className="text-center">
              <p className="font-display text-[3rem] font-light leading-none text-forest">
                <CountUp to={f.n} suffix={f.suffix} />
              </p>
              <p className="mt-3 text-2xs uppercase tracking-[0.18em] text-muted">
                {f.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
