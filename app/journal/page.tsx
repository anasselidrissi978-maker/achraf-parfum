import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles, journalCategories } from "@/lib/data/journal";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { formatDate } from "@/lib/utils";
import { Breadcrumbs, SectionHeading } from "@/components/ui/misc";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await pageLocale();
  return {
    title: "Le Journal du parfum",
    description: "Guides parfum originaux par Achraf Parfum : comprendre les familles olfactives, comparer les concentrations et choisir un cadeau au Maroc.",
    alternates: { canonical: `${SITE.url}/fr/journal`, languages: { fr: `${SITE.url}/fr/journal` } },
    ...(locale === "ar" ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function JournalPage() {
  const locale = await pageLocale();
  const [lead, ...rest] = articles;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Le Journal du parfum — Achraf Parfum",
    url: `${SITE.url}/journal`,
    blogPost: articles.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      datePublished: a.date,
      url: `${SITE.url}/journal/${a.slug}`,
    })),
  };

  return (
    <>
      {locale === "ar" && <p className="shell pt-5 text-sm text-muted" lang="ar">المقالات متوفرة حالياً باللغة الفرنسية.</p>}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Journal" }]} />
      </div>

      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <SectionHeading
            align="left"
            kicker="Le journal"
            title={
              <>
                Tout ce que l&apos;on{" "}
                <span className="display-italic text-gold-dark">apprend en boutique</span>
              </>
            }
            intro="Des repères pour découvrir les notes, comparer les concentrations et choisir un parfum adapté à vos envies."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-10 flex flex-wrap gap-2.5">
            {journalCategories.map((c) => (
              <li key={c}>
                <span className="inline-flex h-8 items-center rounded-pill border border-forest/15 px-4 text-2xs uppercase tracking-[0.14em] text-muted">
                  {c}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Article principal */}
      <section className="pb-[var(--spacing-section)]">
        <div className="shell">
          <Reveal>
            <Link
              href={localePath(locale, `/journal/${lead.slug}`)}
              className="group grid overflow-hidden border border-forest/12 lg:grid-cols-2"
            >
              <div className="relative min-h-[20rem] overflow-hidden bg-cream lg:min-h-[28rem]">
                <Image
                  src={lead.cover}
                  alt={lead.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1.7s] ease-[var(--ease-expo)] group-hover:scale-[1.05]"
                />
              </div>
              <div className="flex flex-col justify-center bg-cream/35 p-8 lg:p-14">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-2xs uppercase tracking-[0.18em] text-gold-dark">
                  <span>{lead.category}</span>
                  <span className="size-1 rotate-45 bg-gold" />
                  <span className="text-muted">{formatDate(lead.date)}</span>
                  <span className="size-1 rotate-45 bg-gold" />
                  <span className="text-muted">{lead.readTime} min de lecture</span>
                </div>
                <h2 className="mt-5 text-d3 transition-colors duration-500 group-hover:text-gold-dark">
                  {lead.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted">{lead.excerpt}</p>
                <span className="mt-8 inline-block text-2xs uppercase tracking-[0.2em] text-forest link-underline">
                  Lire l&apos;article →
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Grille */}
      <section className="pb-[var(--spacing-section)]">
        <div className="shell">
          <Stagger className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3" step={0.07}>
            {rest.map((a) => (
              <StaggerItem key={a.slug}>
                <article className="group">
                  <Link href={localePath(locale, `/journal/${a.slug}`)} className="block overflow-hidden bg-cream">
                    <Image
                      src={a.cover}
                      alt={a.title}
                      width={700}
                      height={525}
                      sizes="(max-width: 768px) 90vw, 32vw"
                      className="ratio-wide w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-expo)] group-hover:scale-[1.06]"
                    />
                  </Link>
                  <div className="mt-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs uppercase tracking-[0.16em]">
                      <span className="text-gold-dark">{a.category}</span>
                      <span className="text-faint">·</span>
                      <span className="text-faint">{a.readTime} min</span>
                    </div>
                    <h2 className="mt-2.5 font-display text-[1.5rem] font-light leading-snug">
                      <Link href={localePath(locale, `/journal/${a.slug}`)} className="link-underline">
                        {a.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{a.excerpt}</p>
                    <p className="mt-4 text-2xs text-faint">{formatDate(a.date)}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
