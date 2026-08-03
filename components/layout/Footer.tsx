"use client";

import Link from "next/link";
import { useState } from "react";
import { CONTACT, footerNav, SITE } from "@/lib/nav";
import { houses } from "@/lib/catalog";
import { useUI } from "@/lib/store";
import {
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
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const toast = useUI((s) => s.toast);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) {
      toast({ title: "Adresse e-mail invalide", tone: "danger" });
      return;
    }
    setDone(true);
    toast({
      title: "Bienvenue dans le cercle",
      body: "Votre code BIENVENUE10 vous attend.",
      tone: "success",
    });
  };

  return (
    <footer className="grain relative mt-px bg-forest-deep text-cream/72">
      <section className="border-b border-cream/10">
        <div className="shell grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-24">
          <Reveal>
            <Crown className="h-5 text-gold" />
            <h2 className="mt-6 text-d3 text-cream">
              Le cercle <span className="display-italic text-gold-light">Achraf</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-cream/62">
              Avant-premières, arrivages confidentiels et conseils de nos parfumeurs. Une
              lettre par mois, jamais plus — et{" "}
              <strong className="font-normal text-cream">10 % sur votre première commande</strong>.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            {done ? (
              <div className="border border-gold/40 bg-gold/8 p-8 text-center">
                <p className="font-display text-[1.6rem] font-light text-cream">
                  Merci, vous y êtes.
                </p>
                <p className="mt-2 text-sm text-cream/60">
                  Votre code&nbsp;:{" "}
                  <strong className="tracking-[0.2em] text-gold-light">BIENVENUE10</strong>
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="nl-email" className="sr-only">
                    Votre adresse e-mail
                  </label>
                  <input
                    id="nl-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className="h-14 flex-1 border-b border-cream/25 bg-transparent px-1 text-base text-cream placeholder:text-cream/35 transition-colors focus:border-gold focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-14 shrink-0 border border-gold bg-gold px-9 text-2xs font-medium uppercase tracking-[0.2em] text-forest-deep transition-colors duration-500 hover:bg-transparent hover:text-gold"
                  >
                    Je m&apos;inscris
                  </button>
                </div>
                <p className="mt-3 text-2xs text-cream/40">
                  Désinscription en un clic. Vos données restent chez nous.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.4fr_3fr]">
        <div>
          <Logo className="text-[0.85rem] text-cream" crownClassName="text-gold" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/55">
            Maison de parfums à Casablanca. Nous sélectionnons, éprouvons et défendons des
            fragrances de haute tenue issues des meilleures maisons orientales.
          </p>

          <ul className="mt-8 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <IconPin width={16} height={16} className="mt-0.5 shrink-0 text-gold" />
              <span className="text-cream/60">{CONTACT.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <IconPhone width={16} height={16} className="shrink-0 text-gold" />
              <a href={CONTACT.phoneHref} className="text-cream/60 link-underline">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <IconMail width={16} height={16} className="shrink-0 text-gold" />
              <a href={`mailto:${CONTACT.email}`} className="text-cream/60 link-underline">
                {CONTACT.email}
              </a>
            </li>
          </ul>

          <div className="mt-7 flex gap-2">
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
                {col.title}
              </p>
              <ul className="mt-5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-cream/55 transition-colors duration-400 hover:text-gold-light"
                    >
                      {l.label}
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
            Nos maisons
          </span>
          {houses.map((h) => (
            <Link
              key={h.slug}
              href={`/maisons/${h.slug}`}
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
            © {new Date().getFullYear()} {SITE.name}. Tous droits réservés.
          </p>
          <p className="max-w-2xl text-center leading-relaxed sm:text-right">
            Les noms de marques de créateurs cités le sont à titre de référence olfactive.
            Achraf Parfum n&apos;est affilié à aucune de ces maisons.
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
