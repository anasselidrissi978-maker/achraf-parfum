import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { houses, productsByHouse } from "@/lib/catalog";
import { HOUSE_COVER } from "@/lib/covers";
import { SITE } from "@/lib/nav";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";
import { IconArrowRight } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Nos maisons de parfum",
  description:
    "RiiFFS, Nusuk, Riviera de Milán, Gulf Orchid, Maison Asrar — cinq maisons de parfumerie orientale sélectionnées par Achraf Parfum. Découvrez leur histoire et leur signature.",
  alternates: { canonical: "/maisons" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Nos maisons — Achraf Parfum",
  url: `${SITE.url}/maisons`,
};

export default async function MaisonsPage() {
  const locale = await pageLocale();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="border-y border-gold/15 bg-forest-deep py-8 sm:py-10 lg:py-14">
        <div className="shell">
          <Breadcrumbs tone="light" items={[{ label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" }, { label: locale === "ar" ? "العلامات" : "Marques" }]} />
          <Reveal className="mt-8 text-center">
            <p className="eyebrow text-gold-light">{locale === "ar" ? "تواقيع مختارة" : "Signatures sélectionnées"}</p>
            <h1 className="mt-3 font-display text-[clamp(2.7rem,6vw,5rem)] font-light text-ivory">{locale === "ar" ? "علاماتنا" : "Nos marques"}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-cream/65 sm:text-base">{locale === "ar" ? "دور عطور نختارها لجودة تركيباتها وأناقة حضورها." : "Des maisons choisies pour la qualité de leurs compositions, la tenue et l’élégance de leur signature."}</p>
          </Reveal>
        </div>
      </section>

      <div className="border-t border-forest/10">
        {houses.map((h, i) => {
          const items = productsByHouse(h.slug);
          const reverse = i % 2 === 1;
          const a = h.ambience;

          return (
            <section
              key={h.slug}
              className="ambience border-b border-forest/10"
              style={
                {
                  "--amb-bg": a.bg,
                  "--amb-fg": a.fg,
                  "--amb-accent": a.accent,
                  "--amb-accent-soft": a.accentSoft,
                } as React.CSSProperties
              }
            >
              <div
                className={`grid lg:grid-cols-2 ${reverse ? "lg:[direction:rtl]" : ""}`}
              >
                <Link
                  href={localePath(locale, `/maisons/${h.slug}`)}
                  className="group relative min-h-[22rem] overflow-hidden lg:min-h-[34rem] lg:[direction:ltr]"
                  aria-label={`Découvrir ${h.name}`}
                >
                  <Image
                    src={HOUSE_COVER[h.slug] ?? HOUSE_COVER.riiffs}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-expo)] group-hover:scale-[1.06]"
                  />
                  <span
                    className="absolute inset-0 transition-opacity duration-700 group-hover:opacity-70"
                    style={{ background: `${a.bg}44` }}
                  />
                </Link>

                <div className="flex flex-col justify-center px-[var(--spacing-gutter)] py-14 lg:py-20 lg:[direction:ltr]">
                  <Reveal>
                    <div
                      className="flex flex-wrap items-center gap-x-4 gap-y-2 text-2xs uppercase tracking-[0.2em]"
                      style={{ color: a.accent }}
                    >
                      <span>{h.origin}</span>
                      <span className="size-1 rotate-45" style={{ background: a.accent }} />
                      <span>{h.founded}</span>
                      <span className="size-1 rotate-45" style={{ background: a.accent }} />
                      <span>{items.length} parfums</span>
                    </div>

                    <h2
                      className="mt-5 text-d2"
                      style={{ color: "var(--amb-fg)" }}
                    >
                      {h.name}
                    </h2>

                    <p
                      className="mt-4 font-display text-[1.4rem] font-light italic leading-snug"
                      style={{ color: a.accentSoft }}
                    >
                      « {h.tagline} »
                    </p>

                    <p
                      className="mt-6 max-w-lg text-base leading-relaxed"
                      style={{ color: "var(--amb-muted)" }}
                    >
                      {h.story}
                    </p>

                    <Link
                      href={localePath(locale, `/maisons/${h.slug}`)}
                      className="group/cta mt-9 inline-flex items-center gap-3 border px-7 py-3.5 text-2xs uppercase tracking-[0.2em] transition-colors duration-500"
                      style={{ borderColor: a.accent + "77", color: a.accent }}
                    >
                      Entrer dans l&apos;univers
                      <IconArrowRight
                        width={15}
                        height={15}
                        className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover/cta:translate-x-1"
                      />
                    </Link>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
