"use client";

import { specLine } from "@/lib/perfume";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { checkoutErrors, emailPattern, normalizePhone, phonePattern } from "@/lib/checkout";
import { useCart, useUI } from "@/lib/store";
import { PRICES_PUBLISHED, totalPendingLabel } from "@/lib/pricing";
import { formatPrice, formatProductPrice } from "@/lib/utils";
import { useCartTotals } from "@/components/layout/CartDrawer";
import { createOrder } from "./actions";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, Input, Textarea } from "@/components/ui/Field";
import { IconArrowLeft, IconBag, IconShield } from "@/components/ui/Icons";
import { EmptyState } from "@/components/ui/misc";
import { Crown } from "@/components/ui/Logo";
import { quoteDelivery } from "@/lib/delivery";
import { trackEcommerce } from "@/lib/ecommerce";


type Form = {
  prenom: string; nom: string; email: string; tel: string;
  adresse: string; complement: string; ville: string; cp: string;
  cadeau: boolean; message: string; cgv: boolean;
};

const EMPTY: Form = {
  prenom: "", nom: "", email: "", tel: "", adresse: "", complement: "",
  ville: "", cp: "",
  cadeau: false, message: "", cgv: false,
};

export default function CommandePage() {
  const locale = getLocaleFromPathname(usePathname());
  const ar = locale === "ar";
  const tr = (fr: string, arText: string) => ar ? arText : fr;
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

  useEffect(() => {
    if (!t.items.length) return;
    let sent = false;
    const send = () => {
      if (!sent) sent = trackEcommerce("begin_checkout", t.items.map(({ product, line }) => ({ product, quantity: line.qty })));
    };
    send();
    window.addEventListener("achraf:analytics-ready", send);
    return () => window.removeEventListener("achraf:analytics-ready", send);
  }, [t.items]);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setF((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };
  const delivery = quoteDelivery(f.ville, t.eligibleCount);
  const total = Math.round((t.subtotal - t.couponValue + delivery.fee) * 100) / 100;
  const validate = () => {
    const next: Partial<Record<keyof Form, string>> = {};
    if (f.prenom.trim().length < 2) next.prenom = tr("Prénom requis", "الاسم الشخصي مطلوب");
    if (f.nom.trim().length < 2) next.nom = tr("Nom requis", "اسم العائلة مطلوب");
    if (!emailPattern.test(f.email.trim())) next.email = tr("E-mail invalide", "البريد الإلكتروني غير صالح");
    if (!phonePattern.test(normalizePhone(f.tel))) next.tel = tr("Numéro marocain invalide", "رقم الهاتف المغربي غير صالح");
    if (f.adresse.trim().length < 6) next.adresse = tr("Adresse trop courte", "أدخل عنواناً أكثر تفصيلاً");
    if (!f.ville.trim()) next.ville = tr("Ville requise", "المدينة مطلوبة");
    if (!f.cgv) next.cgv = tr("Veuillez accepter les conditions générales", "يرجى الموافقة على شروط البيع");
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (submitLock.current) return;
    if (!t.quoteFromDatabase) {
      setOrderError(tr("Les frais de livraison ne sont pas disponibles. Réessayez plus tard ou contactez la boutique.", "رسوم التوصيل غير متاحة حالياً. أعد المحاولة لاحقاً أو تواصل مع المتجر."));
      return;
    }
    if (!validate()) {
      toast({ title: tr("Vérifiez le formulaire", "تحقق من البيانات المدخلة"), tone: "danger" });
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
        cadeau: f.cadeau, message: f.message, cgv: f.cgv,
        expectedTotal: total,
        items: t.items.map((item) => ({ slug: item.product.slug, qty: item.line.qty })),
      });
      if (!result.success) {
        setOrderError(checkoutErrors[result.error][locale]);
        toast({ title: tr("Commande non enregistrée", "تعذر تسجيل الطلب"), body: checkoutErrors[result.error][locale], tone: "danger" });
        return;
      }
      trackEcommerce("purchase", t.items.map(({ product, line }) => ({ product, quantity: line.qty })), {
        transaction_id: result.orderNumber,
        value: result.total,
      });
      try {
        sessionStorage.setItem("ap-order", JSON.stringify({
          ref: result.orderNumber, total: result.total,
          prenom: f.prenom, ville: f.ville,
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
      setOrderError(tr("Impossible de valider la commande pour le moment. Réessayez ou contactez-nous.", "تعذر تأكيد الطلب حالياً. أعد المحاولة أو تواصل معنا."));
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  };

  if (t.count === 0) return <section className="shell py-20"><EmptyState icon={<IconBag width={42} height={42} strokeWidth={0.8} />} title={tr("Aucun article à commander", "السلة فارغة")} body={tr("Votre panier est vide. Découvrez notre sélection pour le remplir.", "تصفح العطور وأضف ما يعجبك إلى السلة.")} action={<ButtonLink href={localePath(locale, "/boutique")}>{tr("Voir la boutique", "تصفح المتجر")}</ButtonLink>} /></section>;

  return <div className="bg-cream/30">
    <header className="border-b border-forest/10 bg-ivory"><div className="shell flex items-center justify-between py-5">
      <Link href={localePath(locale, "/panier")} className="inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-muted"><IconArrowLeft width={15} height={15} />{tr("Panier", "السلة")}</Link>
      <Crown className="h-4" />
      <span className="inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-muted"><IconShield width={15} height={15} className="text-gold-dark" />{tr("Commande", "الطلب")}</span>
    </div></header>
    <div className="shell grid gap-10 pb-20 pt-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
      <form className="space-y-10" noValidate onSubmit={(event) => { event.preventDefault(); void submit(); }}>
        <div><p className="eyebrow">{tr("Commande", "الطلب")}</p><h1 className="mt-3 text-d3">{tr("Finaliser votre commande", "إتمام الطلب")}</h1></div>
        <section aria-labelledby="contact-title" className="border-t border-forest/10 pt-7"><h2 id="contact-title" className="text-d4">{tr("Vos coordonnées", "بيانات الاتصال")}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Input label={tr("Prénom", "الاسم الشخصي")} value={f.prenom} onChange={(e) => set("prenom", e.target.value)} error={errors.prenom} autoComplete="given-name" maxLength={59} />
            <Input label={tr("Nom", "اسم العائلة")} value={f.nom} onChange={(e) => set("nom", e.target.value)} error={errors.nom} autoComplete="family-name" maxLength={60} />
            <Input label={tr("Adresse e-mail", "البريد الإلكتروني")} type="email" value={f.email} onChange={(e) => set("email", e.target.value)} error={errors.email} autoComplete="email" maxLength={254} className="sm:col-span-2" />
            <Input label={tr("Téléphone", "رقم الهاتف")} type="tel" value={f.tel} onChange={(e) => set("tel", e.target.value)} error={errors.tel} placeholder="06 12 34 56 78" autoComplete="tel" maxLength={25} className="sm:col-span-2" />
          </div>
        </section>
        <section aria-labelledby="shipping-title" className="border-t border-forest/10 pt-7"><h2 id="shipping-title" className="text-d4">{tr("Livraison à domicile", "التوصيل إلى المنزل")}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Input label={tr("Adresse", "عنوان التوصيل")} value={f.adresse} onChange={(e) => set("adresse", e.target.value)} error={errors.adresse} placeholder={tr("N°, rue, quartier", "الرقم، الشارع، الحي")} autoComplete="street-address" maxLength={300} className="sm:col-span-2" />
            <Input label={tr("Complément (facultatif)", "تفاصيل إضافية (اختياري)")} value={f.complement} onChange={(e) => set("complement", e.target.value)} placeholder={tr("Étage, appartement, point de repère", "الطابق، الشقة، معلم قريب")} className="sm:col-span-2" />
            <Input label={tr("Ville", "المدينة")} value={f.ville} onChange={(e) => set("ville", e.target.value)} error={errors.ville} autoComplete="address-level2" maxLength={120} />
            <Input label={tr("Code postal (facultatif)", "الرمز البريدي (اختياري)")} value={f.cp} onChange={(e) => set("cp", e.target.value)} autoComplete="postal-code" maxLength={12} />
          </div>
          <div className="mt-6 space-y-4"><Checkbox checked={f.cadeau} onChange={(e) => set("cadeau", e.target.checked)} label={tr("Ajouter un message pour un cadeau", "إضافة رسالة إلى الهدية")} />
            {f.cadeau && <Textarea label={tr("Message à transmettre", "نص الرسالة")} value={f.message} onChange={(e) => set("message", e.target.value)} maxLength={220} hint={tr(`${f.message.length}/220 caractères`, `${f.message.length}/220 حرفاً`)} />}
          </div>
        </section>
        <section aria-labelledby="payment-title" className="border-t border-forest/10 pt-7"><h2 id="payment-title" className="text-d4">{tr("Paiement", "الدفع")}</h2>
          <p className="mt-4 font-medium text-forest">{tr("Paiement à la livraison", "الدفع عند الاستلام")}</p>
          <p className="mt-1 text-sm text-muted">{tr("En espèces à la remise du colis.", "نقداً عند تسلّم الطرد.")}</p>
        </section>
        <section aria-labelledby="confirm-title" className="border-t border-forest/10 pt-7"><h2 id="confirm-title" className="text-d4">{tr("Confirmation", "تأكيد الطلب")}</h2>
          <p className="mt-3 text-sm text-muted">{tr("Vérifiez les articles et le montant dans le récapitulatif avant de valider.", "راجع المنتجات والمبلغ في ملخص الطلب قبل التأكيد.")}</p>
          <div className="mt-5"><Checkbox checked={f.cgv} onChange={(e) => set("cgv", e.target.checked)} label={<>{tr("J’accepte les ", "أوافق على ")}<Link href={localePath(locale, "/mentions-legales")} className="text-forest link-underline">{tr("conditions générales de vente", "الشروط العامة للبيع")}</Link>{tr(" et la politique de confidentialité.", " وسياسة الخصوصية.")}</>} /></div>
          {errors.cgv && <p className="mt-2 text-sm text-danger">{errors.cgv}</p>}
        </section>
        {orderError && <p role="alert" className="border border-danger/25 bg-danger/5 px-4 py-3 text-sm text-danger">{orderError}</p>}
        {!t.quoteFromDatabase && <p role="status" className="text-sm text-danger">{tr("Les frais de livraison sont temporairement indisponibles. La commande en ligne reprendra dès leur synchronisation.", "رسوم التوصيل غير متاحة حالياً. حاول مجدداً لاحقاً.")}</p>}
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting || !t.quoteFromDatabase}>{submitting ? tr("Validation en cours…", "جارٍ تسجيل الطلب…") : PRICES_PUBLISHED ? tr(`Valider — ${formatPrice(total, locale)}`, `تأكيد الطلب — ${formatPrice(total, locale)}`) : tr("Valider ma commande", "تأكيد الطلب")}</Button>
      </form>
      <aside className="lg:sticky lg:top-8 lg:self-start"><div className="border border-forest/12 bg-ivory p-6">
        <h2 className="font-display text-[1.4rem] font-light">{tr("Votre commande", "ملخص الطلب")} ({t.count})</h2>
        <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">{t.items.map(({ line, product }) => <li key={product.slug} className="flex gap-3.5"><div className="relative shrink-0"><Image src={product.images.card} alt="" width={120} height={150} className="h-16 w-[3.25rem] object-cover" /><span className="tnum absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-pill bg-forest text-[0.6rem] text-cream">{line.qty}</span></div><div className="min-w-0 flex-1"><p className="truncate text-sm text-forest-deep">{product.name}</p><p className="truncate text-2xs text-muted">{ar ? (product.size ? `${product.size} مل` : "") : specLine(product)}</p></div>{PRICES_PUBLISHED && <span className="tnum shrink-0 text-sm">{formatProductPrice(product.price * line.qty, locale)}</span>}</li>)}</ul>
        {PRICES_PUBLISHED ? <dl className="mt-6 space-y-2 border-t border-forest/10 pt-5 text-sm"><div className="flex justify-between"><dt className="text-muted">{tr("Sous-total", "المجموع الفرعي")}</dt><dd>{formatPrice(t.subtotal, locale)}</dd></div>{t.couponValue > 0 && <div className="flex justify-between text-success"><dt>{tr("Code promo", "رمز الخصم")}</dt><dd>−{formatPrice(t.couponValue, locale)}</dd></div>}<div className="flex justify-between"><dt className="text-muted">{tr("Livraison", "التوصيل")}</dt><dd>{delivery.free ? tr("Offerte dès 2 articles éligibles (hors décants)", "مجاني من منتجين مؤهلين (باستثناء الديكانت)") : formatPrice(delivery.fee, locale)}</dd></div><div className="flex justify-between border-t border-forest/10 pt-3"><dt>{tr("Total", "المجموع")}</dt><dd className="font-display text-xl">{formatPrice(total, locale)}</dd></div></dl> : <p className="mt-6 border-t border-forest/10 pt-5 font-display text-xl italic text-gold-dark">{totalPendingLabel[locale]}</p>}
        <p className="mt-5 border-t border-forest/10 pt-4 text-xs text-muted">{f.ville.trim() && tr(`Livraison à ${f.ville} · ${delivery.zone === "casablanca" ? "le jour même" : "sous 24 heures"}`, `التوصيل إلى ${f.ville} · ${delivery.zone === "casablanca" ? "في نفس اليوم" : "خلال 24 ساعة"}`)}</p>
      </div></aside>
    </div>
  </div>;
}
