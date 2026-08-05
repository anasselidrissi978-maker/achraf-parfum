"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/lib/nav";
import { getLocaleFromPathname } from "@/lib/locale";
import { contactCopy } from "@/lib/translation";
import { useUI } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Field";
import {
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
  IconWhatsapp,
} from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";

export default function ContactPage() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const c = contactCopy;
  const tr = (obj: { fr: string; ar: string }) => obj[locale];

  const toast = useUI((s) => s.toast);
  const [sent, setSent] = useState(false);

  const subjects = [
    tr(c.subjects.conseil),
    tr(c.subjects.commande),
    tr(c.subjects.retour),
    tr(c.subjects.dispo),
    tr(c.subjects.pro),
    tr(c.subjects.autre),
  ];

  const [f, setF] = useState({ nom: "", email: "", sujet: subjects[0], message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (f.nom.trim().length < 2) err.nom = tr(c.errName);
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(f.email)) err.email = tr(c.errEmail);
    if (f.message.trim().length < 12) err.message = tr(c.errMessage);
    setErrors(err);
    if (Object.keys(err).length) {
      toast({ title: tr(c.toastError), tone: "danger" });
      return;
    }
    setSent(true);
    toast({
      title: tr(c.toastSuccess),
      body: tr(c.toastSuccessBody),
      tone: "success",
    });
  };

  return (
    <>
      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" }, { label: locale === "ar" ? "اتصل بنا" : "Contact" }]} />
      </div>

      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <p className="eyebrow">{tr(c.kicker)}</p>
          <h1 className="mt-4 max-w-3xl text-d1 leading-[0.95]">
            {tr(c.lead)}{" "}
            {c.accent.fr && <span className="display-italic text-gold-dark">{tr(c.accent)}</span>}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            {tr(c.intro)}
          </p>
        </Reveal>
      </section>

      <section className="shell pb-[var(--spacing-section)]">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          {/* Formulaire */}
          <Reveal>
            {sent ? (
              <div className="border border-success/30 bg-success/5 p-10 text-center">
                <h2 className="text-d4">{tr(c.sentTitle)}</h2>
                <p className="mx-auto mt-4 max-w-md text-base text-muted">
                  {f.nom.split(" ")[0] && `${f.nom.split(" ")[0]} — `}{tr(c.sentBody)}
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2.5 bg-forest px-7 text-2xs uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-deep"
                  >
                    <IconWhatsapp width={16} height={16} />
                    {tr(c.openWhatsapp)}
                  </a>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSent(false);
                      setF({ nom: "", email: "", sujet: subjects[0], message: "" });
                    }}
                  >
                    {tr(c.writeAnother)}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="grid gap-8 sm:grid-cols-2">
                  <Input
                    label={tr(c.nameLabel)}
                    value={f.nom}
                    onChange={(e) => setF({ ...f, nom: e.target.value })}
                    error={errors.nom}
                    autoComplete="name"
                  />
                  <Input
                    label={tr(c.emailLabel)}
                    type="email"
                    value={f.email}
                    onChange={(e) => setF({ ...f, email: e.target.value })}
                    error={errors.email}
                    autoComplete="email"
                  />
                  <Select
                    label={tr(c.subjectLabel)}
                    value={f.sujet}
                    onChange={(e) => setF({ ...f, sujet: e.target.value })}
                    className="sm:col-span-2"
                  >
                    {subjects.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </Select>
                  <Textarea
                    label={tr(c.messageLabel)}
                    rows={6}
                    value={f.message}
                    onChange={(e) => setF({ ...f, message: e.target.value })}
                    error={errors.message}
                    hint={tr(c.messageHint)}
                    className="sm:col-span-2"
                  />
                </div>

                <Button type="submit" size="lg" className="mt-10">
                  {tr(c.send)}
                </Button>

                <p className="mt-4 text-2xs text-faint">{tr(c.privacy)}</p>
              </form>
            )}
          </Reveal>

          {/* Coordonnées */}
          <Reveal delay={0.08}>
            <aside className="space-y-10">
              <div className="border border-forest/12 bg-cream/35 p-7">
                <h2 className="font-display text-[1.5rem] font-light">{tr(c.storeTitle)}</h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex gap-3.5">
                    <IconPin width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
                    <div>
                      <dt className="text-2xs uppercase tracking-[0.16em] text-faint">
                        {tr(c.addressLabel)}
                      </dt>
                      <dd className="mt-1 text-forest-deep">{CONTACT.address}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <IconClock width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
                    <div>
                      <dt className="text-2xs uppercase tracking-[0.16em] text-faint">
                        {tr(c.hoursLabel)}
                      </dt>
                      <dd className="mt-1 text-forest-deep">{CONTACT.hours}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <IconPhone width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
                    <div>
                      <dt className="text-2xs uppercase tracking-[0.16em] text-faint">
                        {tr(c.phoneLabel)}
                      </dt>
                      <dd className="mt-1">
                        <a href={CONTACT.phoneHref} className="text-forest-deep link-underline">
                          {CONTACT.phone}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <IconMail width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
                    <div>
                      <dt className="text-2xs uppercase tracking-[0.16em] text-faint">
                        {tr(c.emailContactLabel)}
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${CONTACT.email}`}
                          className="text-forest-deep link-underline"
                        >
                          {CONTACT.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex h-12 items-center justify-center gap-2.5 bg-forest text-2xs uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-deep"
                >
                  <IconWhatsapp width={16} height={16} />
                  {tr(c.writeWhatsapp)}
                </a>
                <p className="mt-3 text-center text-2xs text-faint">{tr(c.replyTime)}</p>
              </div>

              <div className="border border-forest/12 bg-cream/25 p-6">
                <p className="eyebrow">{tr(c.findUs)}</p>
                <p className="mt-3 font-display text-[1.45rem] font-light leading-snug text-forest-deep">
                  {CONTACT.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <p className="mt-4 text-sm text-muted">
                  {CONTACT.hours}
                </p>
                <p className="mt-1 text-2xs text-gold-dark">{tr(c.pickupNote)}</p>
                <a
                  href={CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-5 inline-block text-2xs uppercase tracking-[0.14em] text-forest"
                >
                  {tr(c.openMaps)}
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
