import type { Metadata } from "next";
import Link from "next/link";
import { faq, faqGroups } from "@/lib/data/faq";
import { CONTACT, SITE } from "@/lib/nav";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight, IconWhatsapp } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description:
    "Authenticité, livraison, paiement, retours, conservation : toutes les réponses sur les parfums Achraf Parfum et nos conditions de vente au Maroc.",
  alternates: { canonical: "/faq" },
};

const anchors: Record<string, string> = {
  "Nos produits": "produits",
  Livraison: "livraison",
  Paiement: "paiement",
  Retours: "retours",
  Conseils: "conseils",
  Commande: "commande",
};

export default function FaqPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${SITE.url}/faq`,
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <p className="eyebrow">Aide</p>
          <h1 className="mt-4 max-w-3xl text-d1 leading-[0.95]">
            Questions <span className="display-italic text-gold-dark">fréquentes</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            Les questions que l&apos;on nous pose vraiment, avec des réponses complètes.
            Si la vôtre n&apos;y est pas, écrivez-nous — nous l&apos;ajouterons.
          </p>
        </Reveal>
      </section>

      <section className="shell pb-[var(--spacing-section)]">
        <div className="grid gap-14 lg:grid-cols-[15rem_1fr] lg:gap-20">
          {/* Sommaire */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">Sommaire</p>
            <nav aria-label="Sommaire de la FAQ">
              <ul className="mt-5 space-y-2.5">
                {faqGroups.map((g) => (
                  <li key={g}>
                    <a
                      href={`#${anchors[g] ?? g}`}
                      className="text-sm text-ink-soft transition-colors duration-400 hover:text-gold-dark"
                    >
                      {g}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-10 border border-forest/12 bg-cream/35 p-5">
              <p className="text-sm text-forest-deep">Vous ne trouvez pas ?</p>
              <p className="mt-2 text-2xs leading-relaxed text-muted">
                Notre équipe répond du lundi au samedi, sous une heure en journée.
              </p>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex h-10 items-center justify-center gap-2 border border-forest text-2xs uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                <IconWhatsapp width={15} height={15} />
                WhatsApp
              </a>
            </div>
          </aside>

          {/* Groupes */}
          <div className="space-y-16">
            {faqGroups.map((g) => (
              <section key={g} id={anchors[g] ?? g} className="scroll-mt-32">
                <Reveal>
                  <h2 className="text-d4">{g}</h2>
                  <div className="mt-7">
                    <Accordion
                      items={faq
                        .filter((f) => f.group === g)
                        .map((f) => ({
                          id: f.id,
                          title: f.q,
                          content: <p>{f.a}</p>,
                        }))}
                    />
                  </div>
                </Reveal>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Aide complémentaire */}
      <section className="border-t border-forest/10 bg-cream/45 py-16">
        <div className="shell grid gap-6 sm:grid-cols-3">
          {[
            ["Le quiz olfactif", "Trouvez votre parfum en six questions.", "/quiz"],
            ["Le journal", "Conseils, guides et tendances par notre équipe.", "/journal"],
            ["Nous contacter", "Une question précise ? Écrivez-nous.", "/contact"],
          ].map(([t, b, href]) => (
            <Link
              key={href}
              href={href}
              className="group border border-forest/12 bg-ivory p-7 transition-colors duration-500 hover:border-forest/35"
            >
              <p className="font-display text-[1.4rem] font-light text-forest-deep">{t}</p>
              <p className="mt-2 text-sm text-muted">{b}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-gold-dark">
                Découvrir
                <IconArrowRight
                  width={14}
                  height={14}
                  className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
