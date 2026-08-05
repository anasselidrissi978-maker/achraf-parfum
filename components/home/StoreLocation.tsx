"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/lib/nav";
import { getLocaleFromPathname } from "@/lib/locale";
import { translations } from "@/lib/translation";
import { ButtonLink } from "@/components/ui/Button";
import {
  IconArrowRight,
  IconClock,
  IconPhone,
  IconPin,
  IconWhatsapp,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/misc";
import { RuleGold } from "@/components/ui/primitives";

/**
 * Section Localisation — la boutique physique.
 *
 * Le bouton Maps pointe vers une recherche sur le nom et le quartier :
 * à remplacer par le lien du point GPS exact dès qu'il sera connu
 * (une seule valeur à changer, `CONTACT.mapsUrl`).
 */
export function StoreLocation() {
  const locale = getLocaleFromPathname(usePathname());
  const copy = translations.store;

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

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal>
            <dl className="space-y-9">
              <div className="flex gap-5">
                <span className="mt-1 shrink-0 text-gold-dark">
                  <IconPin width={22} height={22} strokeWidth={0.9} />
                </span>
                <div>
                  <dt className="eyebrow">{copy.addressTitle[locale]}</dt>
                  <dd className="mt-2 font-display text-[1.5rem] font-light leading-snug text-forest-deep">
                    {CONTACT.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              </div>

              <div className="flex gap-5">
                <span className="mt-1 shrink-0 text-gold-dark">
                  <IconClock width={22} height={22} strokeWidth={0.9} />
                </span>
                <div>
                  <dt className="eyebrow">{copy.hoursTitle[locale]}</dt>
                  <dd className="mt-2 text-base text-ink-soft">{copy.hours[locale]}</dd>
                </div>
              </div>

              <div className="flex gap-5">
                <span className="mt-1 shrink-0 text-gold-dark">
                  <IconPhone width={22} height={22} strokeWidth={0.9} />
                </span>
                <div>
                  <dt className="eyebrow">{copy.contactTitle[locale]}</dt>
                  <dd className="mt-2 space-y-1 text-base text-ink-soft">
                    <a
                      href={CONTACT.phoneHref}
                      dir="ltr"
                      className="link-underline block tnum w-fit"
                    >
                      {CONTACT.phone}
                    </a>
                    <a href={CONTACT.emailHref} className="link-underline block w-fit">
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <RuleGold className="mt-10" />

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink
                href={CONTACT.mapsUrl}
                icon={<IconArrowRight width={15} height={15} />}
              >
                {copy.maps[locale]}
              </ButtonLink>
              <ButtonLink
                href={CONTACT.whatsapp}
                variant="outline"
                iconLeft={<IconWhatsapp width={16} height={16} />}
              >
                {translations.order.whatsappCta[locale]}
              </ButtonLink>
            </div>

            <p className="mt-6 text-2xs uppercase tracking-[0.18em] text-gold-dark">
              ✦ {copy.pickup[locale]}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden bg-forest-deep">
              <Image
                src="/img/editorial/riiffs-creation.jpg"
                alt=""
                width={1200}
                height={900}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="ratio-wide w-full object-cover opacity-90"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest-deep/85 via-forest-deep/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 lg:p-9">
                <p className="eyebrow text-gold-light">Achraf Parfum</p>
                <p className="mt-2 font-display text-[1.6rem] font-light leading-tight text-cream">
                  {CONTACT.district} · {CONTACT.city}
                </p>
                <p className="mt-1 text-sm text-cream/70">{CONTACT.landmark}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
