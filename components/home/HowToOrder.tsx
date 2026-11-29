import Link from "next/link";
import { CONTACT } from "@/lib/nav";
import { localePath, type Locale } from "@/lib/locale";

export function HowToOrder({ locale }: { locale: Locale }) {
  const steps = locale === "ar"
    ? ["اختر عطرك", "أضفه إلى السلة", "اختر التوصيل أو الاستلام", "أكد الطلب"]
    : ["Choisissez un parfum", "Ajoutez-le au panier", "Choisissez livraison ou retrait", "Validez la commande"];
  return <section className="bg-forest-tint py-12 sm:py-16"><div className="shell"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">{locale === "ar" ? "الطلب" : "En pratique"}</p><h2 className="mt-3 text-d4">{locale === "ar" ? "كيف تطلب؟" : "Comment commander ?"}</h2></div><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="text-sm text-forest underline underline-offset-4">{locale === "ar" ? "اطلب المساعدة عبر واتساب" : "Besoin d’aide ? WhatsApp"}</a></div><ol className="mt-7 grid gap-3 sm:grid-cols-4">{steps.map((step, index) => <li key={step} className="flex items-center gap-3 border border-forest/10 bg-ivory px-4 py-4"><span className="font-display text-2xl text-gold-dark">{index + 1}</span><span className="text-sm text-forest-deep">{step}</span></li>)}</ol><Link href={localePath(locale, "/boutique")} className="mt-6 inline-flex text-sm font-semibold text-forest underline underline-offset-4">{locale === "ar" ? "ابدأ التسوق" : "Parcourir la boutique"}</Link></div></section>;
}
