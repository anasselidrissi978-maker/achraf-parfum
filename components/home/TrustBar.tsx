"use client";

import { usePathname } from "next/navigation";
import { IconCrown, IconDroplet, IconLeaf, IconTruck } from "@/components/ui/Icons";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { getLocaleFromPathname } from "@/lib/locale";

const pillars = [
  {
    icon: IconDroplet,
    title: { fr: "Parfums d’exception", ar: "عطور استثنائية" },
    body: { fr: "Qualité premium", ar: "جودة فاخرة" },
  },
  {
    icon: IconCrown,
    title: { fr: "Élégance", ar: "أناقة" },
    body: { fr: "& Raffinement", ar: "ورقي" },
  },
  {
    icon: IconLeaf,
    title: { fr: "Ingrédients", ar: "مكونات" },
    body: { fr: "Sélectionnés", ar: "مختارة بعناية" },
  },
  {
    icon: IconTruck,
    title: { fr: "Livraison rapide", ar: "توصيل سريع" },
    body: { fr: "Partout au Maroc", ar: "إلى جميع أنحاء المغرب" },
  },
] as const;

export function TrustBar() {
  const locale = getLocaleFromPathname(usePathname());
  return (
    <section className="border-y border-gold/20 bg-forest-deep text-cream" aria-label={locale === "ar" ? "التزاماتنا" : "Nos engagements"}>
      <div className="shell-wide">
        <Stagger className="grid grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, body }, index) => (
            <StaggerItem key={title.fr} className={`flex min-h-[9.5rem] flex-col items-center justify-center px-3 py-6 text-center sm:min-h-[10.5rem] sm:px-6 ${index % 2 ? "border-s border-gold/20" : ""} ${index >= 2 ? "border-t border-gold/20 lg:border-t-0" : ""} lg:border-s lg:border-gold/20 lg:first:border-s-0`}>
              <span className="grid size-12 place-items-center rounded-full border border-gold/55 text-gold-light sm:size-14"><Icon width={25} height={25} strokeWidth={0.9} /></span>
              <h3 className="mt-3 font-sans text-[0.64rem] font-semibold uppercase leading-snug tracking-[0.12em] text-cream sm:text-[0.7rem]">{title[locale]}</h3>
              <p className="mt-1 text-[0.68rem] text-cream/58 sm:text-xs">{body[locale]}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
