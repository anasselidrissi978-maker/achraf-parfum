import Link from "next/link";
import { bestSellers } from "@/lib/catalog";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";
import { ProductRail } from "@/components/product/ProductRail";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Crown } from "@/components/ui/Logo";

export default async function NotFound() {
  const locale = await pageLocale();

  return (
    <>
      <section className="shell flex min-h-[62vh] flex-col items-center justify-center py-24 text-center">
        <Crown className="h-6" />
        <p className="eyebrow mt-8">Erreur 404</p>
        <h1 className="mt-5 max-w-2xl text-d2">
          Cette page s&apos;est{" "}
          <span className="display-italic text-gold-dark">évaporée</span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted">
          Comme une note de tête, elle n&apos;a pas tenu. Le catalogue, lui, est toujours
          là — et il compte 77 raisons de rester.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink
            href={localePath(locale, "/boutique")}
            icon={<IconArrowRight width={15} height={15} />}
          >
            Voir la boutique
          </ButtonLink>
          <ButtonLink href={localePath(locale, "/")} variant="outline">
            Retour à l&apos;accueil
          </ButtonLink>
        </div>

        <nav className="mt-12" aria-label="Liens utiles">
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-2xs uppercase tracking-[0.16em] text-muted">
            {[
              ["Nouveautés", "/nouveautes"],
              ["Promotions", "/promotions"],
              ["Nos maisons", "/maisons"],
              ["Le quiz", "/quiz"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={localePath(locale, href)}
                  className="link-underline transition-colors hover:text-forest"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <section className="border-t border-forest/10 bg-cream/40 py-[var(--spacing-section)]">
        <div className="shell">
          <p className="eyebrow">Pendant que vous êtes là</p>
          <h2 className="mt-3 text-d4">Nos meilleures ventes</h2>
          <ProductRail products={bestSellers.slice(0, 8)} className="mt-10" />
        </div>
      </section>
    </>
  );
}
