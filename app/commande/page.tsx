"use client";

import { specLine } from "@/lib/perfume";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { useCart, useUI } from "@/lib/store";
import { PRICES_PUBLISHED, totalPendingLabel } from "@/lib/pricing";
import { formatPrice, formatProductPrice } from "@/lib/utils";
import { useCartTotals } from "@/components/layout/CartDrawer";
import { createOrder } from "./actions";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, Input, Radio, Select, Textarea } from "@/components/ui/Field";
import { IconArrowLeft, IconBag, IconShield } from "@/components/ui/Icons";
import { EmptyState } from "@/components/ui/misc";
import { Crown } from "@/components/ui/Logo";

const CITIES = ["Casablanca", "Rabat", "Marrakech", "Tanger", "Fès", "Agadir", "Meknès", "Oujda", "Kénitra", "Tétouan", "Salé", "Mohammedia", "El Jadida", "Nador", "Autre ville"];

type Form = {
  prenom: string; nom: string; email: string; tel: string;
  adresse: string; complement: string; ville: string; cp: string;
  mode: "domicile" | "boutique"; paiement: "livraison" | "boutique";
  cadeau: boolean; message: string; cgv: boolean;
};

const EMPTY: Form = {
  prenom: "", nom: "", email: "", tel: "", adresse: "", complement: "",
  ville: "Casablanca", cp: "", mode: "domicile", paiement: "livraison",
  cadeau: false, message: "", cgv: false,
};

export default function CommandePage() {
  const locale = getLocaleFromPathname(usePathname());
  const t = useCartTotals();
  const clear = useCart((s) => s.clear);
  const toast = useUI((s) => s.toast);
  const router = useRouter();
  const submitLock = useRef(false);
  const requestKey = useRef<string | null>(null);
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setF((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };
  const setMode = (mode: Form["mode"]) => {
    setF((current) => ({ ...current, mode, paiement: mode === "boutique" ? "boutique" : "livraison" }));
    setErrors((current) => ({ ...current, adresse: undefined, ville: undefined, paiement: undefined }));
  };

  const shippingCost = f.mode === "boutique" ? 0 : t.shipping;
  const total = t.total - t.shipping + shippingCost;
  const validate = () => {
    const next: Partial<Record<keyof Form, string>> = {};
    if (f.prenom.trim().length < 2) next.prenom = "Prénom requis";
    if (f.nom.trim().length < 2) next.nom = "Nom requis";
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(f.email)) next.email = "E-mail invalide";
    if (!/^(0|\+212)[\s.-]?[5-7](\d[\s.-]?){8}$/.test(f.tel.replace(/\s/g, ""))) next.tel = "Numéro marocain invalide";
    if (f.mode === "domicile") {
      if (f.adresse.trim().length < 6) next.adresse = "Adresse trop courte";
      if (!f.ville.trim()) next.ville = "Ville requise";
    }
    if (f.paiement !== (f.mode === "boutique" ? "boutique" : "livraison")) next.paiement = "Mode de paiement incompatible";
    if (!f.cgv) next.cgv = "Veuillez accepter les conditions générales";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (submitLock.current) return;
    if (!t.quoteFromDatabase) {
      setOrderError("Les frais de livraison ne sont pas disponibles. Réessayez plus tard ou contactez la boutique.");
      return;
    }
    if (!validate()) {
      toast({ title: "Vérifiez le formulaire", tone: "danger" });
      return;
    }
    submitLock.current = true;
    requestKey.current ??= crypto.randomUUID();
    setSubmitting(true);
    setOrderError(null);
    try {
      const result = await createOrder({
        requestKey: requestKey.current,
        prenom: f.prenom, nom: f.nom, email: f.email, tel: f.tel,
        adresse: f.adresse, complement: f.complement, ville: f.ville, cp: f.cp,
        mode: f.mode, paiement: f.paiement, cadeau: f.cadeau, message: f.message,
        expectedTotal: total,
        items: t.items.map((item) => ({ slug: item.product.slug, qty: item.line.qty })),
      });
      if (!result.success) {
        setOrderError(result.error ?? "Une erreur est survenue. Merci de réessayer.");
        toast({ title: "Commande non enregistrée", body: result.error, tone: "danger" });
        return;
      }
      try {
        sessionStorage.setItem("ap-order", JSON.stringify({
          ref: result.orderNumber, total: result.total ?? total, email: f.email,
          prenom: f.prenom, ville: f.ville, mode: f.mode, paiement: f.paiement,
          whatsappLink: result.whatsappLink,
          items: t.items.map((item) => ({
            slug: item.product.slug, name: item.product.name, qty: item.line.qty,
            price: item.product.price, image: item.product.images.card,
          })),
        }));
      } catch { /* Confirmation remains available without session storage. */ }
      clear();
      requestKey.current = null;
      router.push(localePath(locale, "/commande/confirmation"));
    } catch {
      setOrderError("Impossible de valider la commande pour le moment. Réessayez ou contactez-nous.");
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  };

  if (t.count === 0) return <section className="shell py-20"><EmptyState icon={<IconBag width={42} height={42} strokeWidth={0.8} />} title="Aucun article à commander" body="Votre panier est vide. Découvrez notre sélection pour le remplir." action={<ButtonLink href={localePath(locale, "/boutique")}>Voir la boutique</ButtonLink>} /></section>;

  return <div className="bg-cream/30">
    <header className="border-b border-forest/10 bg-ivory"><div className="shell flex items-center justify-between py-5">
      <Link href={localePath(locale, "/panier")} className="inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-muted"><IconArrowLeft width={15} height={15} />Panier</Link>
      <Crown className="h-4" />
      <span className="inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-muted"><IconShield width={15} height={15} className="text-gold-dark" />Commande</span>
    </div></header>
    <div className="shell grid gap-10 pb-20 pt-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
      <main className="space-y-10">
        <div><p className="eyebrow">Commande</p><h1 className="mt-3 text-d3">Finaliser votre commande</h1><p className="mt-3 text-sm text-muted">Toutes les informations sur une seule page.</p></div>
        <section aria-labelledby="contact-title" className="border-t border-forest/10 pt-7"><h2 id="contact-title" className="text-d4">Vos coordonnées</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Input label="Prénom" value={f.prenom} onChange={(e) => set("prenom", e.target.value)} error={errors.prenom} autoComplete="given-name" />
            <Input label="Nom" value={f.nom} onChange={(e) => set("nom", e.target.value)} error={errors.nom} autoComplete="family-name" />
            <Input label="Adresse e-mail" type="email" value={f.email} onChange={(e) => set("email", e.target.value)} error={errors.email} autoComplete="email" className="sm:col-span-2" />
            <Input label="Téléphone" type="tel" value={f.tel} onChange={(e) => set("tel", e.target.value)} error={errors.tel} placeholder="06 12 34 56 78" autoComplete="tel" className="sm:col-span-2" />
          </div>
        </section>
        <section aria-labelledby="shipping-title" className="border-t border-forest/10 pt-7"><h2 id="shipping-title" className="text-d4">Livraison ou retrait</h2>
          <div className="mt-6 space-y-3">
            <Radio name="mode" checked={f.mode === "domicile"} onChange={() => setMode("domicile")} label="Livraison à domicile" description="Partout au Maroc · frais indiqués dans le récapitulatif" />
            <Radio name="mode" checked={f.mode === "boutique"} onChange={() => setMode("boutique")} label="Retrait en magasin" description={`${CONTACT.address} · ${CONTACT.hours}`} />
          </div>
          {f.mode === "domicile" && <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Input label="Adresse" value={f.adresse} onChange={(e) => set("adresse", e.target.value)} error={errors.adresse} placeholder="N°, rue, quartier" autoComplete="street-address" className="sm:col-span-2" />
            <Input label="Complément (facultatif)" value={f.complement} onChange={(e) => set("complement", e.target.value)} placeholder="Étage, appartement, point de repère" className="sm:col-span-2" />
            <Select label="Ville" value={f.ville} onChange={(e) => set("ville", e.target.value)} error={errors.ville}>{CITIES.map((city) => <option key={city}>{city}</option>)}</Select>
            <Input label="Code postal (facultatif)" value={f.cp} onChange={(e) => set("cp", e.target.value)} autoComplete="postal-code" />
          </div>}
          <div className="mt-6 space-y-4"><Checkbox checked={f.cadeau} onChange={(e) => set("cadeau", e.target.checked)} label="Ajouter un message pour un cadeau" />
            {f.cadeau && <Textarea label="Message à transmettre" value={f.message} onChange={(e) => set("message", e.target.value)} maxLength={220} hint={`${f.message.length}/220 caractères`} />}
          </div>
        </section>
        <section aria-labelledby="payment-title" className="border-t border-forest/10 pt-7"><h2 id="payment-title" className="text-d4">Paiement</h2>
          <div className="mt-6 space-y-3">
            {f.mode === "domicile" ? <Radio name="paiement" checked={f.paiement === "livraison"} onChange={() => set("paiement", "livraison")} label="Paiement à la livraison" description="En espèces à la remise du colis" /> : <Radio name="paiement" checked={f.paiement === "boutique"} onChange={() => set("paiement", "boutique")} label="Paiement en magasin" description={`Au retrait · ${CONTACT.district}, ${CONTACT.city}`} />}
          </div>
          {errors.paiement && <p className="mt-2 text-sm text-danger">{errors.paiement}</p>}
        </section>
        <section aria-labelledby="confirm-title" className="border-t border-forest/10 pt-7"><h2 id="confirm-title" className="text-d4">Confirmation</h2>
          <p className="mt-3 text-sm text-muted">Vérifiez les articles et le montant dans le récapitulatif avant de valider.</p>
          <div className="mt-5"><Checkbox checked={f.cgv} onChange={(e) => set("cgv", e.target.checked)} label={<>J&apos;accepte les <Link href={localePath(locale, "/mentions-legales")} className="text-forest link-underline">conditions générales de vente</Link> et la politique de confidentialité.</>} /></div>
          {errors.cgv && <p className="mt-2 text-sm text-danger">{errors.cgv}</p>}
        </section>
        {orderError && <p role="alert" className="border border-danger/25 bg-danger/5 px-4 py-3 text-sm text-danger">{orderError}</p>}
        {!t.quoteFromDatabase && <p role="status" className="text-sm text-danger">Les frais de livraison sont temporairement indisponibles. La commande en ligne reprendra dès leur synchronisation.</p>}
        <Button size="lg" className="w-full sm:w-auto" disabled={submitting || !t.quoteFromDatabase} onClick={submit}>{submitting ? "Validation en cours…" : PRICES_PUBLISHED ? `Valider — ${formatPrice(total)}` : "Valider ma commande"}</Button>
      </main>
      <aside className="lg:sticky lg:top-8 lg:self-start"><div className="border border-forest/12 bg-ivory p-6">
        <h2 className="font-display text-[1.4rem] font-light">Votre commande ({t.count})</h2>
        <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">{t.items.map(({ line, product }) => <li key={product.slug} className="flex gap-3.5"><div className="relative shrink-0"><Image src={product.images.card} alt="" width={120} height={150} className="h-16 w-[3.25rem] object-cover" /><span className="tnum absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-pill bg-forest text-[0.6rem] text-cream">{line.qty}</span></div><div className="min-w-0 flex-1"><p className="truncate text-sm text-forest-deep">{product.name}</p><p className="truncate text-2xs text-muted">{specLine(product)}</p></div>{PRICES_PUBLISHED && <span className="tnum shrink-0 text-sm">{formatProductPrice(product.price * line.qty)}</span>}</li>)}</ul>
        {PRICES_PUBLISHED ? <dl className="mt-6 space-y-2 border-t border-forest/10 pt-5 text-sm"><div className="flex justify-between"><dt className="text-muted">Sous-total</dt><dd>{formatPrice(t.subtotal)}</dd></div>{t.couponValue > 0 && <div className="flex justify-between text-success"><dt>Code promo</dt><dd>−{formatPrice(t.couponValue)}</dd></div>}<div className="flex justify-between"><dt className="text-muted">Livraison</dt><dd>{shippingCost === 0 ? "Offerte" : formatPrice(shippingCost)}</dd></div><div className="flex justify-between border-t border-forest/10 pt-3"><dt>Total</dt><dd className="font-display text-xl">{formatPrice(total)}</dd></div></dl> : <p className="mt-6 border-t border-forest/10 pt-5 font-display text-xl italic text-gold-dark">{totalPendingLabel.fr}</p>}
        <p className="mt-5 border-t border-forest/10 pt-4 text-xs text-muted">{f.mode === "boutique" ? `Retrait : ${CONTACT.address}` : `Livraison à ${f.ville || "votre adresse"}`}</p>
      </div></aside>
    </div>
  </div>;
}
