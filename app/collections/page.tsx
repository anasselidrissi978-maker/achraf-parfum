import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { collectionProducts, collections } from "@/lib/catalog";
import { COLLECTION_COVER } from "@/lib/covers";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";
import { Breadcrumbs, SectionHeading } from "@/components/ui/misc";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Nos collections",
  description:
    "Homme, Femme, Unisexe, Orientale, Niche, Luxe, Été, Hiver — huit collections pour naviguer dans notre catalogue selon votre humeur, votre saison ou votre budget.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const locale = await pageLocale();
  return (
    <>
      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Collections" }]} />
      </div>

      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <SectionHeading
            align="left"
            kicker="Huit univers"
            title={
              <>
                Nos <span className="display-italic text-gold-dark">collections</span>
              </>
            }
            intro="Un même catalogue, huit manières d'y entrer. Choisissez celle qui correspond à ce que vous cherchez aujourd'hui."
          />
        </Reveal>
      </section>

      <section className="pb-[var(--spacing-section)]">
        <div className="shell">
          <Stagger className="grid gap-px bg-forest/10 sm:grid-cols-2 lg:grid-cols-4" step={0.05}>
            {collections.map((c) => {
              const n = collectionProducts(c).length;
              return (
                <StaggerItem key={c.slug}>
                  <Link
                    href={localePath(locale, `/collections/${c.slug}`)}
                    className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden bg-ivory p-7"
                  >
                    <Image
                      src={COLLECTION_COVER[c.slug]}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-expo)] group-hover:scale-[1.07]"
                    />
                    <span
                      className="absolute inset-0 transition-opacity duration-700"
                      style={{
                        background: `linear-gradient(to top, ${c.tone}f2 8%, ${c.tone}99 45%, ${c.tone}33)`,
                      }}
                    />
                    <div className="relative">
                      <p className="text-2xs uppercase tracking-[0.2em] text-gold-light">
                        {c.kicker}
                      </p>
                      <h2 className="mt-2.5 font-display text-[1.85rem] font-light leading-tight text-cream">
                        {c.title.replace("Collection ", "")}
                      </h2>
                      <p className="mt-2 text-sm leading-snug text-cream/70">
                        {c.description}
                      </p>
                      <p className="tnum mt-4 text-2xs uppercase tracking-[0.16em] text-cream/45">
                        {n} parfums
                      </p>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
    </>
  );
}
