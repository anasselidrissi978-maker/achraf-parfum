"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/nav";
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

const SUBJECTS = [
  "Conseil pour choisir un parfum",
  "Suivi de commande",
  "Retour ou échange",
  "Disponibilité d'une référence",
  "Commande professionnelle / entreprise",
  "Autre",
];

export default function ContactPage() {
  const toast = useUI((s) => s.toast);
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ nom: "", email: "", sujet: SUBJECTS[0], message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (f.nom.trim().length < 2) err.nom = "Votre nom, s'il vous plaît";
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(f.email)) err.email = "E-mail invalide";
    if (f.message.trim().length < 12) err.message = "Quelques mots de plus nous aideraient";
    setErrors(err);
    if (Object.keys(err).length) {
      toast({ title: "Vérifiez le formulaire", tone: "danger" });
      return;
    }
    setSent(true);
    toast({
      title: "Message envoyé",
      body: "Nous répondons sous 24 h ouvrées.",
      tone: "success",
    });
  };

  return (
    <>
      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Contact" }]} />
      </div>

      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <p className="eyebrow">Parlons-en</p>
          <h1 className="mt-4 max-w-3xl text-d1 leading-[0.95]">
            Nous <span className="display-italic text-gold-dark">écrire</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            Une question sur un parfum, une commande, un conseil ? Nous répondons nous-mêmes
            — pas de service client externalisé, pas de réponse automatique.
          </p>
        </Reveal>
      </section>

      <section className="shell pb-[var(--spacing-section)]">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          {/* Formulaire */}
          <Reveal>
            {sent ? (
              <div className="border border-success/30 bg-success/5 p-10 text-center">
                <h2 className="text-d4">Message bien reçu</h2>
                <p className="mx-auto mt-4 max-w-md text-base text-muted">
                  Merci {f.nom.split(" ")[0]}. Nous vous répondons à {f.email} sous 24 heures
                  ouvrées. Pour une réponse immédiate, WhatsApp reste le plus rapide.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2.5 bg-forest px-7 text-2xs uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-deep"
                  >
                    <IconWhatsapp width={16} height={16} />
                    Ouvrir WhatsApp
                  </a>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSent(false);
                      setF({ nom: "", email: "", sujet: SUBJECTS[0], message: "" });
                    }}
                  >
                    Écrire un autre message
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="grid gap-8 sm:grid-cols-2">
                  <Input
                    label="Votre nom"
                    value={f.nom}
                    onChange={(e) => setF({ ...f, nom: e.target.value })}
                    error={errors.nom}
                    autoComplete="name"
                  />
                  <Input
                    label="Votre e-mail"
                    type="email"
                    value={f.email}
                    onChange={(e) => setF({ ...f, email: e.target.value })}
                    error={errors.email}
                    autoComplete="email"
                  />
                  <Select
                    label="Sujet"
                    value={f.sujet}
                    onChange={(e) => setF({ ...f, sujet: e.target.value })}
                    className="sm:col-span-2"
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </Select>
                  <Textarea
                    label="Votre message"
                    rows={6}
                    value={f.message}
                    onChange={(e) => setF({ ...f, message: e.target.value })}
                    error={errors.message}
                    hint="Plus vous êtes précis, plus notre réponse sera utile."
                    className="sm:col-span-2"
                  />
                </div>

                <Button type="submit" size="lg" className="mt-10">
                  Envoyer le message
                </Button>

                <p className="mt-4 text-2xs text-faint">
                  Vos données servent uniquement à vous répondre. Elles ne sont ni revendues
                  ni utilisées à des fins publicitaires.
                </p>
              </form>
            )}
          </Reveal>

          {/* Coordonnées */}
          <Reveal delay={0.08}>
            <aside className="space-y-10">
              <div className="border border-forest/12 bg-cream/35 p-7">
                <h2 className="font-display text-[1.5rem] font-light">La boutique</h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex gap-3.5">
                    <IconPin width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
                    <div>
                      <dt className="text-2xs uppercase tracking-[0.16em] text-faint">
                        Adresse
                      </dt>
                      <dd className="mt-1 text-forest-deep">{CONTACT.address}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <IconClock width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
                    <div>
                      <dt className="text-2xs uppercase tracking-[0.16em] text-faint">
                        Horaires
                      </dt>
                      <dd className="mt-1 text-forest-deep">{CONTACT.hours}</dd>
                      <dd className="mt-0.5 text-2xs text-muted">Fermé le dimanche</dd>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <IconPhone width={17} height={17} className="mt-0.5 shrink-0 text-gold-dark" />
                    <div>
                      <dt className="text-2xs uppercase tracking-[0.16em] text-faint">
                        Téléphone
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
                        E-mail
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
                  Écrire sur WhatsApp
                </a>
                <p className="mt-3 text-center text-2xs text-faint">
                  Réponse sous une heure en journée
                </p>
              </div>

              {/* Carte */}
              <div className="overflow-hidden border border-forest/12">
                <iframe
                  title="Emplacement de la boutique Achraf Parfum à Casablanca"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-7.6410%2C33.5820%2C-7.6180%2C33.5960&layer=mapnik&marker=33.5890%2C-7.6295"
                  className="h-72 w-full border-0 grayscale-[0.35]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex items-center justify-between gap-4 bg-cream/40 px-5 py-4">
                  <p className="text-2xs text-muted">Quartier Gauthier, Casablanca</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Gauthier+Casablanca"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-2xs uppercase tracking-[0.14em] text-forest link-underline"
                  >
                    Itinéraire →
                  </a>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
