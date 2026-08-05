import type { Metadata } from "next";
import { comingSoon, products } from "@/lib/catalog";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { ComingSoonCard } from "@/components/promo/ComingSoonCard";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight, IconWhatsapp } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { CONTACT } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Bientôt disponible — prochains arrivages",
  description:
    "Les parfums en route vers Casablanca. Précommandez, rejoignez la liste d'attente ou activez une alerte WhatsApp pour être prévenu dès l'arrivée.",
  alternates: { canonical: "/bientot-disponible" },
};

/** Date d'arrivée estimée, déterministe par produit. */
function eta(slug: string, index: number) {
  const d = new Date();
  const offset = 9 + ((slug.length * 7 + index * 5) % 34);
  d.setDate(d.getDate() + offset);
  return d.toISOString();
}

export default async function ComingSoonPage() {
  const locale = await pageLocale();
  const items = comingSoon.length
    ? comingSoon
    : products.filter((p) => p.status === "low").slice(0, 6);

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Bientôt disponible — Achraf Parfum",
    url: `${SITE.url}/bientot-disponible`,
    numberOfItems: items.length,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="shell pt-8">
        <Breadcrumbs
          items={[{ label: "Accueil", href: "/" }, { label: "Bientôt disponible" }]}
        />
      </div>

      {/* En-tête */}
      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <p className="eyebrow">En route vers Casablanca</p>
          <h1 className="mt-4 max-w-4xl text-d1 leading-[0.95]">
            Bientôt <span className="display-italic text-gold-dark">disponible</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            Les prochains arrivages, annoncés à l&apos;avance. Les quantités partent vite —
            réservez le vôtre, ou laissez-nous vous prévenir dès la mise en rayon.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-12 grid gap-8 border-y border-forest/10 py-8 sm:grid-cols-3">
            {[
              [
                "1 · Vous réservez",
                "Précommande sans paiement immédiat. Vous confirmez à l'arrivée.",
              ],
              [
                "2 · Nous vous prévenons",
                "SMS ou WhatsApp le jour où le flacon arrive en boutique.",
              ],
              [
                "3 · Vous êtes prioritaire",
                "48 h de priorité sur la liste d'attente avant la mise en vente publique.",
              ],
            ].map(([t, b]) => (
              <li key={t}>
                <p className="font-display text-[1.25rem] font-light text-forest">{t}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Liste */}
      <section className="pb-[var(--spacing-section)]">
        <div className="shell">
          {items.length === 0 ? (
            <div className="py-20 text-center">
              <h2 className="text-d4">Aucun arrivage annoncé pour le moment</h2>
              <p className="mx-auto mt-4 max-w-md text-base text-muted">
                Tout notre catalogue est disponible. Inscrivez-vous à la lettre pour être
                averti des prochaines arrivées.
              </p>
              <div className="mt-8 flex justify-center">
                <ButtonLink href={localePath(locale, "/boutique")} icon={<IconArrowRight width={15} height={15} />}>
                  Voir la boutique
                </ButtonLink>
              </div>
            </div>
          ) : (
            <Stagger className="grid gap-10 md:grid-cols-2 lg:grid-cols-3" step={0.07}>
              {items.map((p, i) => (
                <StaggerItem key={p.slug}>
                  <ComingSoonCard product={p} eta={eta(p.slug, i)} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      {/* Alerte WhatsApp */}
      <section className="border-t border-forest/10 bg-forest-deep py-16 text-cream">
        <div className="shell grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-gold-light">Ne rien manquer</p>
            <h2 className="mt-4 text-d4 text-cream">
              Recevez les arrivages{" "}
              <span className="display-italic text-gold-light">en avant-première</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/60">
              Un message WhatsApp le jour où le flacon arrive. Pas de spam, pas de
              promotion déguisée — uniquement les parfums que vous avez suivis.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={`${CONTACT.whatsapp}?text=${encodeURIComponent("Bonjour, je souhaite être averti·e des prochains arrivages.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center gap-3 border border-gold bg-gold text-2xs uppercase tracking-[0.2em] text-forest-deep transition-colors duration-500 hover:bg-transparent hover:text-gold"
            >
              <IconWhatsapp width={18} height={18} />
              Activer l&apos;alerte WhatsApp
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
