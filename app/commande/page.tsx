"use client";

import { specLine } from "@/lib/perfume";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { useCart, useUI } from "@/lib/store";
import { PRICES_PUBLISHED, totalPendingLabel } from "@/lib/pricing";
import { cx, formatPrice, formatProductPrice } from "@/lib/utils";
import { useCartTotals } from "@/components/layout/CartDrawer";
import { createOrder } from "./actions";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, Input, Radio, Select, Textarea } from "@/components/ui/Field";
import {
  IconArrowLeft,
  IconBag,
  IconCheck,
  IconShield,
  IconTruck,
} from "@/components/ui/Icons";
import { EmptyState } from "@/components/ui/misc";
import { Crown } from "@/components/ui/Logo";

const EASE = [0.16, 1, 0.3, 1] as const;

const STEPS = ["Coordonnées", "Livraison", "Paiement", "Vérification"] as const;

const CITIES = [
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Tanger",
  "Fès",
  "Agadir",
  "Meknès",
  "Oujda",
  "Kénitra",
  "Tétouan",
  "Salé",
  "Mohammedia",
  "El Jadida",
  "Nador",
  "Autre ville",
];

interface Form {
  prenom: string;
  nom: string;
  email: string;
  tel: string;
  adresse: string;
  complement: string;
  ville: string;
  cp: string;
  mode: "domicile" | "boutique";
  paiement: "livraison" | "boutique";
  cadeau: boolean;
  message: string;
  cgv: boolean;
}

const EMPTY: Form = {
  prenom: "",
  nom: "",
  email: "",
  tel: "",
  adresse: "",
  complement: "",
  ville: "Casablanca",
  cp: "",
  mode: "domicile",
  paiement: "livraison",
  cadeau: false,
  message: "",
  cgv: false,
};

export default function CommandePage() {
  const locale = getLocaleFromPathname(usePathname());
  const t = useCartTotals();
  const clear = useCart((s) => s.clear);
  const toast = useUI((s) => s.toast);
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((s) => ({ ...s, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const shippingCost = f.mode === "boutique" ? 0 : t.shipping;
  const total = t.total - t.shipping + shippingCost;

  const validate = (s: number) => {
    const e: Partial<Record<keyof Form, string>> = {};
    if (s === 0) {
      if (f.prenom.trim().length < 2) e.prenom = "Prénom requis";
      if (f.nom.trim().length < 2) e.nom = "Nom requis";
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(f.email)) e.email = "E-mail invalide";
      if (!/^(0|\+212)[\s.-]?[5-7](\d[\s.-]?){8}$/.test(f.tel.replace(/\s/g, "")))
        e.tel = "Numéro marocain invalide (ex. 06 12 34 56 78)";
    }
    if (s === 1 && f.mode !== "boutique") {
      if (f.adresse.trim().length < 6) e.adresse = "Adresse trop courte";
      if (!f.ville) e.ville = "Ville requise";
    }
    if (s === 3 && !f.cgv) e.cgv = "Veuillez accepter les conditions générales";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate(step)) {
      toast({ title: "Vérifiez le formulaire", tone: "danger" });
      return;
    }
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async () => {
    if (!validate(3)) {
      toast({ title: "Veuillez accepter les conditions", tone: "danger" });
      return;
    }
    setSubmitting(true);
    setOrderError(null);

    const result = await createOrder({
      prenom: f.prenom,
      nom: f.nom,
      email: f.email,
      tel: f.tel,
      adresse: f.adresse,
      complement: f.complement,
      ville: f.ville,
      cp: f.cp,
      mode: f.mode,
      paiement: f.paiement,
      cadeau: f.cadeau,
      message: f.message,
      items: t.items.map((i) => ({ slug: i.product.slug, qty: i.line.qty })),
    });

    if (!result.success) {
      setSubmitting(false);
      setOrderError(result.error ?? "Une erreur est survenue. Merci de réessayer.");
      toast({ title: "Commande non enregistrée", body: result.error, tone: "danger" });
      return;
    }

    // La commande existe déjà en base à ce stade — sessionStorage ne sert
    // qu'à afficher la page de confirmation, ce n'est pas la source de vérité.
    try {
      sessionStorage.setItem(
        "ap-order",
        JSON.stringify({
          ref: result.orderNumber,
          total: result.total ?? total,
          email: f.email,
          prenom: f.prenom,
          ville: f.ville,
          mode: f.mode,
          paiement: f.paiement,
          whatsappLink: result.whatsappLink,
          items: t.items.map((i) => ({
            slug: i.product.slug,
            name: i.product.name,
            qty: i.line.qty,
            price: i.product.price,
            image: i.product.images.card,
          })),
        }),
      );
    } catch {
      /* stockage indisponible — la confirmation reste générique */
    }
    clear();
    router.push(localePath(locale, "/commande/confirmation"));
  };

  if (t.count === 0) {
    return (
      <section className="shell py-20">
        <EmptyState
          icon={<IconBag width={42} height={42} strokeWidth={0.8} />}
          title="Aucun article à commander"
          body="Votre panier est vide. Découvrez notre sélection pour le remplir."
          action={<ButtonLink href={localePath(locale, "/boutique")}>Voir la boutique</ButtonLink>}
        />
      </section>
    );
  }

  return (
    <div className="bg-cream/30">
      {/* En-tête sobre du tunnel */}
      <header className="border-b border-forest/10 bg-ivory">
        <div className="shell flex items-center justify-between py-5">
          <Link href={localePath(locale, "/panier")} className="inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-forest">
            <IconArrowLeft width={15} height={15} />
            Panier
          </Link>
          <Crown className="h-4" />
          <span className="inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-muted">
            <IconShield width={15} height={15} className="text-gold-dark" />
            Paiement sécurisé
          </span>
        </div>
      </header>

      <div className="shell grid gap-14 pb-24 pt-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        {/* Étapes */}
        <div>
          <ol className="flex items-center gap-2">
            {STEPS.map((s, i) => (
              <li key={s} className="flex flex-1 items-center gap-2">
                <button
                  onClick={() => i < step && setStep(i)}
                  disabled={i > step}
                  className="flex min-w-0 items-center gap-2.5 text-left disabled:cursor-default"
                >
                  <span
                    className={cx(
                      "tnum grid size-7 shrink-0 place-items-center rounded-pill border text-2xs transition-colors duration-500",
                      i < step
                        ? "border-forest bg-forest text-cream"
                        : i === step
                          ? "border-gold bg-gold text-forest-deep"
                          : "border-forest/20 text-faint",
                    )}
                  >
                    {i < step ? <IconCheck width={13} height={13} /> : i + 1}
                  </span>
                  <span
                    className={cx(
                      "hidden truncate text-2xs uppercase tracking-[0.14em] sm:block",
                      i === step ? "text-forest" : "text-faint",
                    )}
                  >
                    {s}
                  </span>
                </button>
                {i < STEPS.length - 1 && (
                  <span
                    className={cx(
                      "h-px flex-1 transition-colors duration-500",
                      i < step ? "bg-forest" : "bg-forest/15",
                    )}
                  />
                )}
              </li>
            ))}
          </ol>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 22 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="mt-12"
            >
              {step === 0 && (
                <section>
                  <h1 className="text-d4">Vos coordonnées</h1>
                  <p className="mt-3 text-sm text-muted">
                    Pour vous joindre en cas de question sur la livraison.
                  </p>
                  <div className="mt-9 grid gap-7 sm:grid-cols-2">
                    <Input
                      label="Prénom"
                      value={f.prenom}
                      onChange={(e) => set("prenom", e.target.value)}
                      error={errors.prenom}
                      autoComplete="given-name"
                    />
                    <Input
                      label="Nom"
                      value={f.nom}
                      onChange={(e) => set("nom", e.target.value)}
                      error={errors.nom}
                      autoComplete="family-name"
                    />
                    <Input
                      label="Adresse e-mail"
                      type="email"
                      value={f.email}
                      onChange={(e) => set("email", e.target.value)}
                      error={errors.email}
                      hint="Pour le suivi de commande"
                      autoComplete="email"
                      className="sm:col-span-2"
                    />
                    <Input
                      label="Téléphone"
                      type="tel"
                      value={f.tel}
                      onChange={(e) => set("tel", e.target.value)}
                      error={errors.tel}
                      hint="Le livreur vous appellera à l'arrivée"
                      placeholder="06 12 34 56 78"
                      autoComplete="tel"
                      className="sm:col-span-2"
                    />
                  </div>
                </section>
              )}

              {step === 1 && (
                <section>
                  <h1 className="text-d4">Livraison</h1>
                  <p className="mt-3 text-sm text-muted">
                    Choisissez le mode qui vous arrange.
                  </p>

                  <div className="mt-8 space-y-3">
                    <Radio
                      name="mode"
                      checked={f.mode === "domicile"}
                      onChange={() => set("mode", "domicile")}
                      label="Livraison à domicile"
                      description="Partout au Maroc · frais confirmés avec le montant de la commande"
                    />
                    <Radio
                      name="mode"
                      checked={f.mode === "boutique"}
                      onChange={() => set("mode", "boutique")}
                      label="Retrait en magasin — gratuit"
                      description={`${CONTACT.address} · ouvert tous les jours, ${CONTACT.hoursShort}`}
                    />
                  </div>

                  {f.mode !== "boutique" && (
                    <div className="mt-9 grid gap-7 sm:grid-cols-2">
                      <Input
                        label="Adresse"
                        value={f.adresse}
                        onChange={(e) => set("adresse", e.target.value)}
                        error={errors.adresse}
                        placeholder="N°, rue, quartier"
                        autoComplete="street-address"
                        className="sm:col-span-2"
                      />
                      <Input
                        label="Complément (facultatif)"
                        value={f.complement}
                        onChange={(e) => set("complement", e.target.value)}
                        placeholder="Étage, appartement, point de repère"
                        className="sm:col-span-2"
                      />
                      <Select
                        label="Ville"
                        value={f.ville}
                        onChange={(e) => set("ville", e.target.value)}
                        error={errors.ville}
                      >
                        {CITIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </Select>
                      <Input
                        label="Code postal (facultatif)"
                        value={f.cp}
                        onChange={(e) => set("cp", e.target.value)}
                        autoComplete="postal-code"
                      />
                    </div>
                  )}

                  <div className="mt-9 space-y-5 border-t border-forest/10 pt-8">
                    <Checkbox
                      checked={f.cadeau}
                      onChange={(e) => set("cadeau", e.target.checked)}
                      label={
                        <>
                          C&apos;est un cadeau —{" "}
                          <span className="text-muted">
                            emballage offert et prix masqué sur le bon de livraison
                          </span>
                        </>
                      }
                    />
                    {f.cadeau && (
                      <Textarea
                        label="Mot à joindre (écrit à la main)"
                        value={f.message}
                        onChange={(e) => set("message", e.target.value)}
                        maxLength={220}
                        hint={`${f.message.length}/220 caractères`}
                        placeholder="Joyeux anniversaire…"
                      />
                    )}
                  </div>
                </section>
              )}

              {step === 2 && (
                <section>
                  <h1 className="text-d4">Paiement</h1>
                  <p className="mt-3 text-sm text-muted">Choisissez le règlement qui vous convient.</p>

                  <div className="mt-8 space-y-3">
                    <Radio
                      name="paiement"
                      checked={f.paiement === "livraison"}
                      onChange={() => set("paiement", "livraison")}
                      label="Paiement à la livraison"
                      description="En espèces, au moment de la remise du colis. Le plus choisi."
                    />
                    <Radio
                      name="paiement"
                      checked={f.paiement === "boutique"}
                      onChange={() => set("paiement", "boutique")}
                      label="Paiement en magasin"
                      description={`Au retrait de votre commande · ${CONTACT.district}, ${CONTACT.city}`}
                    />
                  </div>
                </section>
              )}

              {step === 3 && (
                <section>
                  <h1 className="text-d4">Vérification</h1>
                  <p className="mt-3 text-sm text-muted">
                    Un dernier coup d&apos;œil avant de valider.
                  </p>

                  <dl className="mt-9 divide-y divide-forest/10 border-y border-forest/10">
                    {[
                      ["Contact", `${f.prenom} ${f.nom} · ${f.email} · ${f.tel}`, 0],
                      [
                        "Livraison",
                        f.mode === "boutique"
                          ? `Retrait en magasin — ${CONTACT.address}`
                          : `${f.adresse}${f.complement ? `, ${f.complement}` : ""} — ${f.ville}${f.cp ? ` ${f.cp}` : ""}`,
                        1,
                      ],
                      [
                        "Paiement",
                        f.paiement === "livraison"
                          ? "À la livraison, en espèces"
                          : "En magasin, au retrait",
                        2,
                      ],
                      ...(f.cadeau
                        ? ([["Cadeau", `Emballage offert${f.message ? ` · « ${f.message} »` : ""}`, 1]] as const)
                        : []),
                    ].map(([k, v, s]) => (
                      <div key={k as string} className="flex items-start justify-between gap-6 py-4">
                        <div className="min-w-0">
                          <dt className="text-2xs uppercase tracking-[0.16em] text-faint">
                            {k as string}
                          </dt>
                          <dd className="mt-1 text-sm text-ink-soft">{v as string}</dd>
                        </div>
                        <button
                          onClick={() => setStep(s as number)}
                          className="shrink-0 text-2xs uppercase tracking-[0.14em] text-gold-dark link-underline"
                        >
                          Modifier
                        </button>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8 space-y-4">
                    <Checkbox
                      checked={f.cgv}
                      onChange={(e) => set("cgv", e.target.checked)}
                      label={
                        <>
                          J&apos;accepte les{" "}
                          <Link href={localePath(locale, "/mentions-legales")} className="text-forest link-underline">
                            conditions générales de vente
                          </Link>{" "}
                          et la politique de confidentialité.
                        </>
                      }
                    />
                    {errors.cgv && <p className="text-2xs text-danger">{errors.cgv}</p>}
                  </div>
                </section>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          {orderError && (
            <p className="mt-10 border border-danger/25 bg-danger/5 px-4 py-3 text-sm text-danger">
              {orderError}
            </p>
          )}
          <div className="mt-12 flex flex-wrap gap-3">
            {step > 0 && (
              <Button
                variant="outline"
                size="lg"
                onClick={() => setStep((s) => s - 1)}
                iconLeft={<IconArrowLeft width={15} height={15} />}
              >
                Retour
              </Button>
            )}
            {step < STEPS.length - 1 ? (
              <Button size="lg" className="flex-1 sm:flex-none" onClick={next}>
                Continuer
              </Button>
            ) : (
              <Button
                size="lg"
                className="flex-1 sm:flex-none"
                disabled={submitting}
                onClick={submit}
              >
                {submitting
                  ? "Validation en cours…"
                  : PRICES_PUBLISHED
                    ? `Valider — ${formatPrice(total)}`
                    : "Valider ma commande"}
              </Button>
            )}
          </div>
        </div>

        {/* Récapitulatif */}
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="border border-forest/12 bg-ivory p-6">
            <h2 className="font-display text-[1.4rem] font-light">
              Votre commande ({t.count})
            </h2>

            <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
              {t.items.map(({ line, product: p }) => (
                <li key={p.slug} className="flex gap-3.5">
                  <div className="relative shrink-0">
                    <Image
                      src={p.images.card}
                      alt=""
                      width={120}
                      height={150}
                      className="h-16 w-[3.25rem] object-cover"
                    />
                    <span className="tnum absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-pill bg-forest text-[0.6rem] text-cream">
                      {line.qty}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-forest-deep">{p.name}</p>
                    <p className="truncate text-2xs text-muted">{specLine(p)}</p>
                  </div>
                  {PRICES_PUBLISHED && (
                    <span className="tnum shrink-0 text-sm">
                      {formatProductPrice(p.price * line.qty)}
                    </span>
                  )}
                </li>
              ))}
            </ul>

            {PRICES_PUBLISHED ? (
              <dl className="mt-6 space-y-2 border-t border-forest/10 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Sous-total</dt>
                  <dd className="tnum">{formatPrice(t.subtotal)}</dd>
                </div>
                {t.couponValue > 0 && (
                  <div className="flex justify-between text-success">
                    <dt>Code promo</dt>
                    <dd className="tnum">−{formatPrice(t.couponValue)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-muted">Livraison</dt>
                  <dd className="tnum">
                    {shippingCost === 0 ? (
                      <span className="text-success">Offerte</span>
                    ) : (
                      formatPrice(shippingCost)
                    )}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-forest/10 pt-3.5">
                  <dt className="font-display text-[1.25rem] font-light">Total</dt>
                  <dd className="tnum font-display text-[1.4rem]">{formatPrice(total)}</dd>
                </div>
              </dl>
            ) : (
              <p className="mt-6 border-t border-forest/10 pt-5 font-display text-[1.2rem] font-light italic leading-snug text-gold-dark">
                {totalPendingLabel.fr}
              </p>
            )}

            <ul className="mt-6 space-y-2.5 border-t border-forest/10 pt-5 text-2xs text-muted">
              <li className="flex items-start gap-2.5">
                <IconTruck width={14} height={14} className="mt-0.5 shrink-0 text-gold-dark" />
                Expédition sous 24 h ouvrées
              </li>
              <li className="flex items-start gap-2.5">
                <IconShield width={14} height={14} className="mt-0.5 shrink-0 text-gold-dark" />
                Retour sous 14 jours si le flacon est scellé
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
