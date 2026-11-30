import type { Metadata } from "next";
import Link from "next/link";
import { faq, faqGroups } from "@/lib/data/faq";
import { CONTACT, SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { faqCopy } from "@/lib/translation";
import { Accordion } from "@/components/ui/Accordion";
import { IconArrowRight, IconWhatsapp } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";
import { localePath } from "@/lib/locale";
import { policies } from "@/lib/data/policies";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await pageLocale();
  return locale === "ar"
    ? { title: "الأسئلة الشائعة", description: "إجابات عن العطور والتوصيل والدفع والإرجاع لدى أشرف بارفان." }
    : { title: "Questions fréquentes", description: "Réponses sur les parfums, la livraison, le paiement et les retours chez Achraf Parfum au Maroc." };
}

const anchors: Record<string, string> = {
  "Nos produits": "produits",
  Livraison: "livraison",
  Paiement: "paiement",
  Retours: "retours",
  Conseils: "conseils",
  Commande: "commande",
};

export default async function FaqPage() {
  const locale = await pageLocale();
  const c = faqCopy;
  const tr = (obj: { fr: string; ar: string }) => obj[locale];

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${SITE.url}${localePath(locale, "/faq")}`,
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: locale === "ar" ? f.qAr : f.q,
      acceptedAnswer: { "@type": "Answer", text: locale === "ar" ? f.aAr : f.a },
    })),
  };

  const helpLinks = [
    { title: tr(c.helpLinks.quiz.title), body: tr(c.helpLinks.quiz.body), href: "/quiz" },
    { title: tr(c.helpLinks.journal.title), body: tr(c.helpLinks.journal.body), href: "/journal" },
    { title: tr(c.helpLinks.contact.title), body: tr(c.helpLinks.contact.body), href: "/contact" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="shell pt-8">
        <Breadcrumbs items={[
          { label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" },
          { label: locale === "ar" ? "الأسئلة الشائعة" : "FAQ" },
        ]} />
      </div>

      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <p className="eyebrow">{tr(c.kicker)}</p>
          <h1 className="mt-4 max-w-3xl text-d1 leading-[0.95]">
            {tr(c.lead)}{" "}
            <span className="display-italic text-gold-dark">{tr(c.accent)}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            {tr(c.intro)}
          </p>
        </Reveal>
      </section>

      <section className="shell pb-[var(--spacing-section)]">
        <div className="grid gap-14 lg:grid-cols-[15rem_1fr] lg:gap-20">
          {/* Sommaire */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">{tr(c.tableOfContents)}</p>
            <nav aria-label={tr(c.tableOfContents)}>
              <ul className="mt-5 space-y-2.5">
                {faqGroups.map((g) => (
                  <li key={g}>
                    <a
                      href={`#${anchors[g] ?? g}`}
                      className="text-sm text-ink-soft transition-colors duration-400 hover:text-gold-dark"
                    >
                      {(c.groups as Record<string, { fr: string; ar: string }>)[g]?.[locale] ?? g}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-10 border border-forest/12 bg-cream/35 p-5">
              <p className="text-sm text-forest-deep">{tr(c.notFound)}</p>
              <p className="mt-2 text-2xs leading-relaxed text-muted">
                {tr(c.notFoundBody)}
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
                  <h2 className="text-d4">
                    {(c.groups as Record<string, { fr: string; ar: string }>)[g]?.[locale] ?? g}
                  </h2>
                  <div className="mt-7">
                    <Accordion
                      items={faq
                        .filter((f) => f.group === g)
                        .map((f) => ({
                          id: f.id,
                          title: locale === "ar" ? f.qAr : f.q,
                          content: <p>{locale === "ar" ? f.aAr : f.a}</p>,
                        }))}
                    />
                  </div>
                </Reveal>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="shell pb-14">
        <h2 className="text-d4">{locale === "ar" ? "سياسات المتجر" : "Politiques de la boutique"}</h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {policies.map((policy) => <li key={policy.slug}><Link href={localePath(locale, `/politiques/${policy.slug}`)} className="inline-flex min-h-11 items-center border border-forest/15 px-4 text-sm text-forest-deep hover:border-gold-dark">{locale === "ar" ? policy.titleAr : policy.title}</Link></li>)}
        </ul>
      </section>

      {/* Aide complémentaire */}
      <section className="border-t border-forest/10 bg-cream/45 py-16">
        <div className="shell grid gap-6 sm:grid-cols-3">
          {helpLinks.map(({ title, body, href }) => (
            <Link
              key={href}
              href={href}
              className="group border border-forest/12 bg-ivory p-7 transition-colors duration-500 hover:border-forest/35"
            >
              <p className="font-display text-[1.4rem] font-light text-forest-deep">{title}</p>
              <p className="mt-2 text-sm text-muted">{body}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-gold-dark">
                {tr(c.helpLinks.discover)}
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
