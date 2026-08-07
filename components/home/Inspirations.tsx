import Image from "next/image";
import Link from "next/link";
import { designers, getProduct } from "@/lib/catalog";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { IconArrowRight } from "@/components/ui/Icons";

export async function Inspirations() {
  const locale = await pageLocale();
  const featured = designers.slice(0, 8);

  return (
    <section className="section bg-cream/55">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-24">
          <Reveal>
            <p className="eyebrow">Trouver l&apos;équivalence</p>
            <h2 className="mt-4 text-d2">
              Vous connaissez déjà{" "}
              <span className="display-italic text-gold-dark">le parfum</span> que vous
              cherchez
            </h2>
            <p className="mt-7 text-base leading-relaxed text-muted">
              Un parfum vous a marqué mais son prix vous arrête ? Nos maisons en proposent
              des interprétations remarquables. Choisissez la marque de créateur qui vous
              plaît — nous vous montrons ce qui s&apos;en approche le plus.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-faint">
              Nous n&apos;imitons pas : nous sélectionnons des compositions originales dont
              l&apos;accord principal évoque celui que vous aimez. Chaque fiche indique
              clairement sa référence olfactive.
            </p>
            <Link
              href={localePath(locale, "/boutique?inspiration=1")}
              className="group mt-9 inline-flex items-center gap-3 text-2xs uppercase tracking-[0.2em] text-forest link-underline"
            >
              Explorer les {designers.length} marques
              <IconArrowRight
                width={15}
                height={15}
                className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1"
              />
            </Link>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-px bg-forest/10 sm:grid-cols-4" step={0.06}>
            {featured.map((d) => {
              const sample = getProduct(d.products[0]);
              return (
                <StaggerItem key={d.slug}>
                  <Link
                    href={localePath(locale, `/inspirations/${d.slug}`)}
                    className="group relative flex aspect-square flex-col items-center justify-center gap-1 bg-ivory p-4 text-center"
                  >
                    {sample && (
                      <Image
                        src={sample.images.card}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 45vw, 15vw"
                        className="object-cover opacity-0 transition-opacity duration-[1.2s] ease-[var(--ease-expo)] group-hover:opacity-25"
                      />
                    )}
                    <span className="relative font-display text-[1.05rem] font-light leading-tight text-forest-deep transition-colors duration-500 group-hover:text-gold-dark">
                      {d.name}
                    </span>
                    <span className="relative text-[0.6rem] uppercase tracking-[0.16em] text-faint">
                      {d.count} parfum{d.count > 1 ? "s" : ""}
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
