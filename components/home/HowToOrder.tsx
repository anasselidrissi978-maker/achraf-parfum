"use client";

import { usePathname } from "next/navigation";
import { CONTACT, PAYMENT_METHODS, type PaymentMethod } from "@/lib/nav";
import { getLocaleFromPathname } from "@/lib/locale";
import { translations } from "@/lib/translation";
import { ButtonLink } from "@/components/ui/Button";
import {
  IconCheck,
  IconClock,
  IconPhone,
  IconPin,
  IconTruck,
  IconWhatsapp,
} from "@/components/ui/Icons";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/misc";

/**
 * Section Commander — les quatre informations demandées au client,
 * puis les trois modes de règlement.
 *
 * Interface uniquement : aucun backend, aucun paiement connecté.
 * Stripe est présenté comme « bientôt disponible ».
 */

const FIELDS = ["fieldName", "fieldPhone", "fieldAddress", "fieldProduct"] as const;

const PAYMENT_ICON: Record<PaymentMethod, typeof IconTruck> = {
  cod: IconTruck,
  stripe: IconClock,
  pickup: IconPin,
};

const PAYMENT_COPY: Record<PaymentMethod, { label: "cod" | "stripe" | "pickup"; hint: "codHint" | "stripeHint" | "pickupHint" }> = {
  cod: { label: "cod", hint: "codHint" },
  stripe: { label: "stripe", hint: "stripeHint" },
  pickup: { label: "pickup", hint: "pickupHint" },
};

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

        {/* Moyens de règlement */}
        <div className="mt-20">
          <Reveal>
            <p className="eyebrow">{copy.paymentTitle[locale]}</p>
          </Reveal>

          <Stagger className="mt-8 grid gap-6 sm:grid-cols-3">
            {PAYMENT_METHODS.map((method) => {
              const Icon = PAYMENT_ICON[method];
              const { label, hint } = PAYMENT_COPY[method];
              const soon = method === "stripe";
              return (
                <StaggerItem
                  key={method}
                  className="flex gap-4 border border-forest/12 bg-ivory p-6"
                >
                  <span className="mt-0.5 shrink-0 text-gold-dark">
                    <Icon width={22} height={22} strokeWidth={0.9} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-[1.25rem] font-light leading-tight text-forest-deep">
                        {copy[label][locale]}
                      </h3>
                      {!soon && (
                        <IconCheck width={14} height={14} className="text-success" />
                      )}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {copy[hint][locale]}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
