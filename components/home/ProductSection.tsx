"use client";

import { usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { ProductRail } from "@/components/product/ProductRail";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/misc";
import { cx } from "@/lib/utils";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { translations } from "@/lib/translation";

type SectionKey = keyof typeof translations.sections;

const TONES = {
  ivory: "bg-ivory",
  paper: "bg-paper",
  cream: "bg-cream/45",
} as const;

/**
 * Section catalogue de la page d'accueil.
 *
 * Un seul composant pour Meilleures ventes, Nouveautés, Femme, Homme et Mixte :
 * les produits viennent du catalogue (`lib/catalog`), les textes de `lib/translation`.
 * Aucune donnée n'est dupliquée ici.
 */
export function ProductSection({
  section,
  products,
  href,
  tone = "ivory",
  id,
}: {
  section: SectionKey;
  products: Product[];
  /** Chemin non localisé — `localePath` s'en charge. */
  href: string;
  tone?: keyof typeof TONES;
  id?: string;
}) {
  const locale = getLocaleFromPathname(usePathname());
  const copy = translations.sections[section];

  if (products.length === 0) return null;

  return (
    <section id={id} className={cx("section", TONES[tone])}>
      <div className="shell">
        <Reveal>
          <SectionHeading
            align="between"
            kicker={copy.kicker[locale]}
            title={
              <>
                {copy.lead[locale]}{" "}
                <span className="display-italic text-gold-dark">{copy.accent[locale]}</span>
              </>
            }
            intro={copy.intro[locale]}
            action={
              <ButtonLink
                href={localePath(locale, href)}
                variant="outline"
                icon={<IconArrowRight width={15} height={15} />}
              >
                {copy.cta[locale]}
              </ButtonLink>
            }
          />
        </Reveal>
        <ProductRail products={products} className="mt-14" />
      </div>
    </section>
  );
}
