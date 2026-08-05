"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/misc";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { translations } from "@/lib/translation";

/** Les visuels viennent du catalogue ; libellés et liens sont localisés. */
const CATEGORIES = [
  { key: "men", href: "/collections/homme", image: "/img/products/imperial-blue/card.jpg" },
  { key: "women", href: "/collections/femme", image: "/img/products/samah-pearl/card.jpg" },
  { key: "unisex", href: "/collections/unisexe", image: "/img/products/golden-elixir/card.jpg" },
  { key: "sets", href: "/coffrets", image: "/img/products/samah-royale/card.jpg" },
  { key: "fresh", href: "/nouveautes", image: "/img/products/elyssia-aura/card.jpg" },
  { key: "deals", href: "/promotions", image: "/img/products/prive-rouge/card.jpg" },
] as const;

export function Categories() {
  const locale = getLocaleFromPathname(usePathname());
  const copy = translations.categories;

  return (
    <section className="section bg-ivory">
      <div className="shell">
        <Reveal>
          <SectionHeading
            kicker={copy.kicker[locale]}
            title={
              <>
                {copy.lead[locale]}{" "}
                <span className="display-italic text-gold-dark">{copy.accent[locale]}</span>
              </>
            }
            intro={copy.intro[locale]}
          />
        </Reveal>

        <Stagger className="mt-16 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-6">
          {CATEGORIES.map((c) => (
            <StaggerItem key={c.href}>
              <Link href={localePath(locale, c.href)} className="group block">
                <div className="relative overflow-hidden bg-cream">
                  <Image
                    src={c.image}
                    alt=""
                    width={400}
                    height={500}
                    sizes="(max-width: 768px) 45vw, 16vw"
                    className="ratio-editorial w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-expo)] group-hover:scale-[1.07]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-forest-deep/0 transition-colors duration-700 group-hover:bg-forest-deep/12" />
                </div>
                <p className="mt-4 font-display text-[1.2rem] font-light leading-tight text-forest-deep transition-colors duration-500 group-hover:text-gold-dark">
                  {copy[c.key].label[locale]}
                </p>
                <p className="mt-0.5 text-2xs text-faint">{copy[c.key].hint[locale]}</p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
