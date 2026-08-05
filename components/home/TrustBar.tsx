"use client";

import { usePathname } from "next/navigation";
import { IconClock, IconShield, IconTruck, IconWhatsapp } from "@/components/ui/Icons";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { getLocaleFromPathname } from "@/lib/locale";
import { translations } from "@/lib/translation";

/**
 * Bande de confiance — prolonge le hero en vert plus clair.
 * Les quatre promesses de la maison, avant toute proposition commerciale.
 */

const PILLARS = [
  { key: "delivery", icon: IconTruck },
  { key: "cod", icon: IconClock },
  { key: "authentic", icon: IconShield },
  { key: "support", icon: IconWhatsapp },
] as const;

export function TrustBar() {
  const locale = getLocaleFromPathname(usePathname());

  return (
    <section className="bg-forest text-cream" aria-label="Nos engagements">
      <div className="shell">
        <Stagger className="grid grid-cols-1 divide-y divide-cream/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {PILLARS.map(({ key, icon: Icon }) => {
            const item = translations.trust[key];
            return (
              <StaggerItem
                key={key}
                className="flex gap-4 py-8 sm:px-6 lg:border-s lg:border-cream/12 lg:first:border-s-0 lg:py-11"
              >
                <span className="mt-0.5 shrink-0 text-gold-light">
                  <Icon width={24} height={24} strokeWidth={0.9} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[1.2rem] font-light leading-tight text-cream">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/60">
                    {item.body[locale]}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
