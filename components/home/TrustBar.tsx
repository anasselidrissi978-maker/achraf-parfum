import type { Locale } from "@/lib/locale";
import { IconBag, IconShield, IconTruck, IconWhatsapp } from "@/components/ui/Icons";

export function TrustBar({ locale }: { locale: Locale }) {
  const items = [
    { icon: IconShield, fr: "Maisons identifiées", ar: "علامات واضحة" },
    { icon: IconTruck, fr: "Livraison au Maroc", ar: "التوصيل في المغرب" },
    { icon: IconBag, fr: "Retrait à Casablanca", ar: "الاستلام في الدار البيضاء" },
    { icon: IconWhatsapp, fr: "Conseil sur WhatsApp", ar: "المساعدة عبر واتساب" },
  ];
  return <section className="border-y border-forest/10 bg-forest-tint" aria-label={locale === "ar" ? "خدماتنا" : "Nos services"}><ul className="shell grid grid-cols-2 gap-px py-4 sm:grid-cols-4">{items.map(({ icon: Icon, fr, ar }) => <li key={fr} className="flex min-h-16 items-center gap-2 px-2 text-xs font-medium text-forest-deep sm:justify-center sm:gap-3 sm:text-sm"><Icon width={19} height={19} className="shrink-0 text-gold-dark" strokeWidth={1.4} /><span>{locale === "ar" ? ar : fr}</span></li>)}</ul></section>;
}
