"use client";

import { usePathname } from "next/navigation";
import { CONTACT } from "@/lib/nav";
import { getLocaleFromPathname } from "@/lib/locale";
import { translations } from "@/lib/translation";
import { ButtonLink } from "@/components/ui/Button";
import {
  IconPhone,
  IconWhatsapp,
} from "@/components/ui/Icons";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/misc";

/**
 * Section Commander — les quatre informations demandées au client,
 * avec un accès direct à WhatsApp et au téléphone.
 */

const FIELDS = ["fieldName", "fieldPhone", "fieldAddress", "fieldProduct"] as const;

export function HowToOrder() {
  const locale = getLocaleFromPathname(usePathname());
  const copy = translations.order;

  return (
    <section className="section bg-cream/45">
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

        {/* Les quatre informations à transmettre */}
        <Stagger className="mt-16 grid gap-px overflow-hidden border border-forest/10 bg-forest/10 sm:grid-cols-2 lg:grid-cols-4">
          {FIELDS.map((field, i) => (
            <StaggerItem key={field} className="bg-ivory p-7">
              <span className="font-display text-[2.25rem] font-light leading-none text-gold/45">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 font-display text-[1.3rem] font-light leading-tight text-forest-deep">
                {copy[field][locale]}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink
              href={CONTACT.whatsapp}
              size="lg"
              iconLeft={<IconWhatsapp width={17} height={17} />}
            >
              {copy.whatsappCta[locale]}
            </ButtonLink>
            <ButtonLink
              href={CONTACT.phoneHref}
              size="lg"
              variant="outline"
              iconLeft={<IconPhone width={16} height={16} />}
            >
              {copy.callCta[locale]}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
