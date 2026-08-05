"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CONTACT, footerNav, PAYMENT_METHODS, SITE } from "@/lib/nav";
import { houses } from "@/lib/catalog";
import { useUI } from "@/lib/store";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { footerCopy, translateLinkLabel, translations } from "@/lib/translation";
import {
  IconClock,
  IconFacebook,
  IconInstagram,
  IconMail,
  IconPhone,
  IconPin,
  IconTiktok,
  IconWhatsapp,
} from "@/components/ui/Icons";
import { Crown, Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";

export function Footer() {
  const locale = getLocaleFromPathname(usePathname());
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const toast = useUI((s) => s.toast);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) {
      toast({ title: footerCopy.invalidEmail[locale], tone: "danger" });
      return;
    }
    setDone(true);
    toast({ title: footerCopy.welcomeTitle[locale], tone: "success" });
  };

  return (
    <footer className="grain relative mt-px bg-forest-deep text-cream/72">
      <section className="border-b border-cream/10">
        <div className="shell grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-24">
          <Reveal>
            <Crown className="h-5 text-gold" />
            <h2 className="mt-6 text-d3 text-cream">
              {footerCopy.circleTitle[locale]}{" "}
              <span className="display-italic text-gold-light">
                {footerCopy.circleAccent[locale]}
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-cream/62">
              {footerCopy.circleBody[locale]}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            {done ? (
              <div className="border border-gold/40 bg-gold/8 p-8 text-center">
                <p className="font-display text-[1.6rem] font-light text-cream">
                  {footerCopy.thanks[locale]}
                </p>
                <p className="mt-2 text-sm text-cream/60">
                  {footerCopy.confirmed[locale]}
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="nl-email" className="sr-only">
                    {footerCopy.emailLabel[locale]}
                  </label>
                  <input
                    id="nl-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={footerCopy.emailPlaceholder[locale]}
                    className="h-14 flex-1 border-b border-cream/25 bg-transparent px-1 text-base text-cream placeholder:text-cream/35 transition-colors focus:border-gold focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-14 shrink-0 border border-gold bg-gold px-9 text-2xs font-medium uppercase tracking-[0.2em] text-forest-deep transition-colors duration-500 hover:bg-transparent hover:text-gold"
                  >
                    {footerCopy.submit[locale]}
                  </button>
                </div>
                <p className="mt-3 text-2xs text-cream/40">
                  {footerCopy.privacy[locale]}
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.4fr_3fr]">
        <div>
          <Logo
            href={localePath(locale, "/")}
            className="text-[0.9rem] text-cream"
            markClassName="text-gold"
            plateClassName="fill-transparent"
          />
          <p className="mt-7 max-w-xs text-sm leading-relaxed text-cream/55">
            {footerCopy.about[locale]}
          </p>

          <ul className="mt-8 space-y-3.5 text-sm">
            <li className="flex items-start gap-3">
              <IconPin width={16} height={16} className="mt-0.5 shrink-0 text-gold" />
              <span className="text-cream/60">
                {CONTACT.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <IconPhone width={16} height={16} className="shrink-0 text-gold" />
              <a
                href={CONTACT.phoneHref}
                dir="ltr"
                className="link-underline tnum text-cream/60"
              >
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <IconMail width={16} height={16} className="shrink-0 text-gold" />
              <a href={CONTACT.emailHref} className="link-underline text-cream/60">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <IconClock width={16} height={16} className="mt-0.5 shrink-0 text-gold" />
              <span className="text-cream/60">
                <span className="block">{footerCopy.openDaily[locale]}</span>
                <span className="tnum block">{CONTACT.hoursShort}</span>
              </span>
            </li>
          </ul>

          {/* Moyens de règlement */}
          <div className="mt-8">
            <p className="text-2xs font-medium uppercase tracking-[0.22em] text-gold-light/85">
              {translations.order.paymentTitle[locale]}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {PAYMENT_METHODS.map((method) => (
                <li
                  key={method}
                  className="border border-cream/15 px-3 py-1.5 text-2xs text-cream/60"
                >
                  {translations.order[method][locale]}
                  {method === "stripe" && (
                    <span className="ms-1.5 text-gold-light/70">
                      · {translations.order.stripeHint[locale]}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex gap-2">
            <Social href={CONTACT.instagram} label="Instagram">
              <IconInstagram width={17} height={17} />
            </Social>
            <Social href={CONTACT.tiktok} label="TikTok">
              <IconTiktok width={17} height={17} />
            </Social>
            <Social href={CONTACT.facebook} label="Facebook">
              <IconFacebook width={17} height={17} />
            </Social>
            <Social href={CONTACT.whatsapp} label="WhatsApp">
              <IconWhatsapp width={17} height={17} />
            </Social>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-2xs font-medium uppercase tracking-[0.22em] text-gold-light/85">
                {translateLinkLabel(col.title, locale)}
              </p>
              <ul className="mt-5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={localePath(locale, l.href)}
                      className="text-sm text-cream/55 transition-colors duration-400 hover:text-gold-light"
                    >
                      {translateLinkLabel(l.label, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="shell flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-7">
          <span className="text-2xs uppercase tracking-[0.22em] text-cream/35">
            {footerCopy.ourHouses[locale]}
          </span>
          {houses.map((h) => (
            <Link
              key={h.slug}
              href={localePath(locale, `/maisons/${h.slug}`)}
              className="font-display text-[1.15rem] font-light tracking-[0.06em] text-cream/50 transition-colors duration-500 hover:text-gold-light"
            >
              {h.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="shell flex flex-col items-center justify-between gap-4 py-6 text-2xs text-cream/35 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {footerCopy.rights[locale]}
          </p>
          <p className="max-w-2xl text-center leading-relaxed sm:text-right">
            {footerCopy.disclaimer[locale]}
          </p>
        </div>
      </div>
    </footer>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-10 place-items-center border border-cream/15 text-cream/65 transition-all duration-500 hover:border-gold hover:bg-gold hover:text-forest-deep"
    >
      {children}
    </a>
  );
}
