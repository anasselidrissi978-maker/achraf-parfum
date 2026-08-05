"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { getProducts } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { useAlerts, useUI, useWishlist } from "@/lib/store";
import { cx, formatPrice } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, Input } from "@/components/ui/Field";
import { IconArrowRight, IconHeart, IconUser } from "@/components/ui/Icons";
import { Crown } from "@/components/ui/Logo";
import { Breadcrumbs } from "@/components/ui/misc";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Historique de démonstration — à brancher sur le back-office. */
const ORDERS = [
  {
    ref: "AP-2026-4821",
    date: "2026-07-14",
    status: "Livrée",
    total: 738,
    items: ["samah-pearl", "prive-gold"],
  },
  {
    ref: "AP-2026-4390",
    date: "2026-05-02",
    status: "Livrée",
    total: 399,
    items: ["imperial-noir"],
  },
];

const ADDRESSES = [
  {
    label: "Domicile",
    line: "18, rue Ibn Batouta, appartement 5",
    city: "Casablanca 20250",
    tel: "+212 6 12 34 56 78",
    isDefault: true,
  },
  {
    label: "Bureau",
    line: "Immeuble Zenith, boulevard Zerktouni, 3ᵉ étage",
    city: "Casablanca 20100",
    tel: "+212 5 22 00 00 00",
    isDefault: false,
  },
];

type Tab = "commandes" | "favoris" | "adresses" | "alertes" | "profil";

const TABS: [Tab, string][] = [
  ["commandes", "Mes commandes"],
  ["favoris", "Mes favoris"],
  ["adresses", "Mes adresses"],
  ["alertes", "Mes alertes"],
  ["profil", "Mon profil"],
];

export default function ComptePage() {
  const locale = getLocaleFromPathname(usePathname());
  const [logged, setLogged] = useState(false);
  const [mode, setMode] = useState<"connexion" | "inscription">("connexion");
  const [tab, setTab] = useState<Tab>("commandes");
  const [mounted, setMounted] = useState(false);
  const toast = useUI((s) => s.toast);

  const wishSlugs = useWishlist((s) => s.slugs);
  const alertSlugs = useAlerts((s) => s.slugs);

  useEffect(() => setMounted(true), []);

  if (!logged) {
    return (
      <>
        <div className="shell pt-8">
          <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Mon compte" }]} />
        </div>

        <section className="shell grid gap-14 pb-24 pt-12 lg:grid-cols-2 lg:gap-24 lg:pt-20">
          <div>
            <Crown className="h-5" />
            <h1 className="mt-7 text-d2">
              {mode === "connexion" ? (
                <>
                  Bon <span className="display-italic text-gold-dark">retour</span>
                </>
              ) : (
                <>
                  Rejoindre le <span className="display-italic text-gold-dark">cercle</span>
                </>
              )}
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              {mode === "connexion"
                ? "Retrouvez vos commandes, vos favoris et vos adresses enregistrées."
                : "Un compte pour suivre vos commandes, conserver vos favoris et recevoir les avant-premières."}
            </p>

            <ul className="mt-10 space-y-3.5 text-sm text-muted">
              {[
                "Suivi de commande en temps réel",
                "Favoris synchronisés",
                "Adresses enregistrées pour commander plus vite",
                "Alertes sur les arrivages qui vous intéressent",
              ].map((l) => (
                <li key={l} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" />
                  {l}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-forest/12 bg-cream/35 p-8 lg:p-10">
            <div className="flex gap-6 border-b border-forest/12">
              {(["connexion", "inscription"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={cx(
                    "relative pb-4 text-2xs font-medium uppercase tracking-[0.18em] transition-colors duration-400",
                    mode === m ? "text-forest" : "text-faint hover:text-ink-soft",
                  )}
                >
                  {m === "connexion" ? "Connexion" : "Créer un compte"}
                  {mode === m && (
                    <motion.span
                      layoutId="acct-tab"
                      className="absolute inset-x-0 -bottom-px h-px bg-gold"
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  )}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLogged(true);
                toast({
                  title:
                    mode === "connexion" ? "Vous êtes connecté" : "Compte créé",
                  tone: "success",
                });
              }}
              className="mt-8 space-y-7"
            >
              {mode === "inscription" && (
                <div className="grid gap-7 sm:grid-cols-2">
                  <Input label="Prénom" required autoComplete="given-name" />
                  <Input label="Nom" required autoComplete="family-name" />
                </div>
              )}
              <Input label="Adresse e-mail" type="email" required autoComplete="email" />
              <Input
                label="Mot de passe"
                type="password"
                required
                autoComplete={mode === "connexion" ? "current-password" : "new-password"}
                hint={mode === "inscription" ? "8 caractères minimum" : undefined}
              />
              {mode === "inscription" && (
                <Checkbox
                  defaultChecked
                  label="Je souhaite recevoir la lettre mensuelle (arrivages et conseils)."
                />
              )}

              <Button type="submit" block size="lg">
                {mode === "connexion" ? "Se connecter" : "Créer mon compte"}
              </Button>

              {mode === "connexion" && (
                <button
                  type="button"
                  className="block w-full text-center text-2xs uppercase tracking-[0.14em] text-muted link-underline"
                  onClick={() =>
                    toast({
                      title: "Lien envoyé",
                      body: "Consultez votre boîte e-mail.",
                      tone: "success",
                    })
                  }
                >
                  Mot de passe oublié ?
                </button>
              )}
            </form>

            <p className="mt-8 border-t border-forest/10 pt-6 text-2xs leading-relaxed text-faint">
              Espace de démonstration : aucune donnée n&apos;est transmise ni conservée. À
              connecter à votre back-office lors de la mise en production.
            </p>
          </div>
        </section>
      </>
    );
  }

  /* ----------------------------- Espace client ----------------------------- */

  const wished = mounted ? getProducts(wishSlugs) : [];
  const alerted = mounted ? getProducts(alertSlugs) : [];

  return (
    <>
      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Mon compte" }]} />
      </div>

      <section className="shell pb-24 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Espace client</p>
            <h1 className="mt-3 text-d2">Bonjour, Anass</h1>
          </div>
          <Button variant="ghost" onClick={() => setLogged(false)}>
            Se déconnecter
          </Button>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-16">
          {/* Navigation */}
          <nav aria-label="Navigation du compte">
            <ul className="flex gap-2 overflow-x-auto no-scrollbar lg:flex-col lg:gap-0">
              {TABS.map(([id, label]) => (
                <li key={id} className="lg:border-b lg:border-forest/10">
                  <button
                    onClick={() => setTab(id)}
                    aria-current={tab === id}
                    className={cx(
                      "whitespace-nowrap px-4 py-3 text-2xs uppercase tracking-[0.16em] transition-colors duration-400 lg:w-full lg:px-0 lg:text-left",
                      tab === id ? "text-forest" : "text-faint hover:text-ink-soft",
                    )}
                  >
                    {label}
                    {id === "favoris" && mounted && wishSlugs.length > 0 && (
                      <span className="tnum ml-2 text-gold-dark">{wishSlugs.length}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contenu */}
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {tab === "commandes" && (
                  <section>
                    <h2 className="text-d4">Mes commandes</h2>
                    <ul className="mt-8 space-y-4">
                      {ORDERS.map((o) => {
                        const items = getProducts(o.items);
                        return (
                          <li
                            key={o.ref}
                            className="border border-forest/12 bg-cream/25 p-6"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-4">
                              <div>
                                <p className="tnum font-display text-[1.35rem] font-light text-forest-deep">
                                  {o.ref}
                                </p>
                                <p className="mt-1 text-2xs text-muted">
                                  {new Intl.DateTimeFormat("fr-MA", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                  }).format(new Date(o.date))}
                                </p>
                              </div>
                              <div className="text-right">
                                <span className="inline-flex h-6 items-center bg-success/12 px-2.5 text-2xs uppercase tracking-[0.14em] text-success">
                                  {o.status}
                                </span>
                                <p className="tnum mt-2 text-base">{formatPrice(o.total)}</p>
                              </div>
                            </div>

                            <ul className="mt-5 space-y-1.5 border-t border-forest/10 pt-4">
                              {items.map((p) => (
                                <li key={p.slug} className="flex justify-between gap-4 text-sm">
                                  <Link
                                    href={localePath(locale, `/parfum/${p.slug}`)}
                                    className="text-ink-soft link-underline"
                                  >
                                    {p.name}
                                  </Link>
                                  <span className="tnum shrink-0 text-faint">
                                    {formatPrice(p.price)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                )}

                {tab === "favoris" && (
                  <section>
                    <h2 className="text-d4">Mes favoris</h2>
                    {wished.length === 0 ? (
                      <div className="mt-8 border border-forest/12 p-10 text-center">
                        <IconHeart
                          width={32}
                          height={32}
                          strokeWidth={0.9}
                          className="mx-auto text-sage"
                        />
                        <p className="mt-5 text-base text-muted">
                          Vous n&apos;avez pas encore de favoris.
                        </p>
                        <ButtonLink href={localePath(locale, "/boutique")} variant="outline" className="mt-6">
                          Parcourir la boutique
                        </ButtonLink>
                      </div>
                    ) : (
                      <>
                        <ul className="mt-8 divide-y divide-forest/10 border-y border-forest/10">
                          {wished.map((p) => (
                            <li key={p.slug} className="flex items-center justify-between gap-4 py-4">
                              <div className="min-w-0">
                                <Link
                                  href={localePath(locale, `/parfum/${p.slug}`)}
                                  className="block truncate font-display text-[1.25rem] font-light link-underline"
                                >
                                  {p.name}
                                </Link>
                                <p className="truncate text-2xs text-muted">
                                  {p.house.replace(/-/g, " ")} · {p.familyLabel}
                                </p>
                              </div>
                              <span className="tnum shrink-0 text-sm">
                                {formatPrice(p.price)}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <ButtonLink
                          href={localePath(locale, "/favoris")}
                          variant="outline"
                          className="mt-8"
                          icon={<IconArrowRight width={15} height={15} />}
                        >
                          Voir la page favoris
                        </ButtonLink>
                      </>
                    )}
                  </section>
                )}

                {tab === "adresses" && (
                  <section>
                    <h2 className="text-d4">Mes adresses</h2>
                    <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                      {ADDRESSES.map((a) => (
                        <li
                          key={a.label}
                          className={cx(
                            "border p-6",
                            a.isDefault
                              ? "border-gold/45 bg-gold-pale/25"
                              : "border-forest/12",
                          )}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p className="font-display text-[1.3rem] font-light">{a.label}</p>
                            {a.isDefault && (
                              <span className="text-2xs uppercase tracking-[0.14em] text-gold-dark">
                                Par défaut
                              </span>
                            )}
                          </div>
                          <p className="mt-3 text-sm leading-relaxed text-muted">
                            {a.line}
                            <br />
                            {a.city}
                            <br />
                            {a.tel}
                          </p>
                          <div className="mt-5 flex gap-4 text-2xs uppercase tracking-[0.14em]">
                            <button className="text-forest link-underline">Modifier</button>
                            <button className="text-faint link-underline hover:text-danger">
                              Supprimer
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline" className="mt-8">
                      Ajouter une adresse
                    </Button>
                  </section>
                )}

                {tab === "alertes" && (
                  <section>
                    <h2 className="text-d4">Mes alertes de disponibilité</h2>
                    <p className="mt-4 text-base text-muted">
                      Nous vous prévenons dès qu&apos;une de ces références arrive en
                      boutique.
                    </p>
                    {alerted.length === 0 ? (
                      <div className="mt-8 border border-forest/12 p-10 text-center">
                        <p className="text-base text-muted">
                          Aucune alerte active pour le moment.
                        </p>
                        <ButtonLink
                          href={localePath(locale, "/bientot-disponible")}
                          variant="outline"
                          className="mt-6"
                        >
                          Voir les prochains arrivages
                        </ButtonLink>
                      </div>
                    ) : (
                      <ul className="mt-8 divide-y divide-forest/10 border-y border-forest/10">
                        {alerted.map((p) => (
                          <li key={p.slug} className="flex items-center justify-between gap-4 py-4">
                            <Link
                              href={localePath(locale, `/parfum/${p.slug}`)}
                              className="truncate font-display text-[1.25rem] font-light link-underline"
                            >
                              {p.name}
                            </Link>
                            <span className="shrink-0 text-2xs uppercase tracking-[0.14em] text-gold-dark">
                              Alerte active
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                )}

                {tab === "profil" && (
                  <section>
                    <h2 className="text-d4">Mon profil</h2>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        toast({ title: "Profil mis à jour", tone: "success" });
                      }}
                      className="mt-8 max-w-lg space-y-7"
                    >
                      <div className="grid gap-7 sm:grid-cols-2">
                        <Input label="Prénom" defaultValue="Anass" />
                        <Input label="Nom" defaultValue="" />
                      </div>
                      <Input
                        label="Adresse e-mail"
                        type="email"
                        defaultValue="onlynass.contact@gmail.com"
                      />
                      <Input label="Téléphone" type="tel" placeholder="06 12 34 56 78" />
                      <Checkbox defaultChecked label="Recevoir la lettre mensuelle" />
                      <Checkbox label="Recevoir les alertes promotions par SMS" />
                      <Button type="submit">Enregistrer</Button>
                    </form>

                    <div className="mt-14 border-t border-forest/10 pt-8">
                      <p className="text-sm text-muted">
                        Besoin d&apos;aide sur une commande ?{" "}
                        <a
                          href={CONTACT.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-forest link-underline"
                        >
                          Écrivez-nous sur WhatsApp
                        </a>
                      </p>
                    </div>
                  </section>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
