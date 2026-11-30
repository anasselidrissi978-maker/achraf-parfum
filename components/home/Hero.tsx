import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { localePath, type Locale } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { IconArrowRight, IconWhatsapp } from "@/components/ui/Icons";

export function Hero({ locale, products }: { locale: Locale; products: Product[] }) {
  const message = encodeURIComponent(locale === "ar" ? "السلام عليكم، أريد نصيحة لاختيار عطر من متجركم." : "Bonjour, je souhaite un conseil pour choisir un parfum dans votre boutique.");
  return <section className="relative isolate overflow-hidden bg-forest-deep text-ivory">
    <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_40%,rgba(199,167,96,.17),transparent_45%)]" />
    <div className="shell relative grid min-h-[34rem] items-center gap-8 py-12 sm:min-h-[37rem] md:grid-cols-[minmax(0,1.08fr)_minmax(18rem,0.92fr)] md:gap-8 md:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-16">
      <div className="relative z-10 min-w-0 max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">Achraf Parfum · Casablanca</p>
        <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[.98] text-ivory">{locale === "ar" ? "عطور تختارها على ذوقك" : "Le parfum qui vous ressemble"}</h1>
        <p className="mt-6 max-w-lg text-sm leading-7 text-cream/78 sm:text-base">{locale === "ar" ? "مجموعة مختارة من دور عطور متعددة. اكتشف عطور الرجال والنساء والعطور المشتركة، واستشرنا لاختيار عطرك." : "Une parfumerie indépendante, plusieurs maisons et des fragrances pour chaque envie. Découvrez notre sélection et demandez conseil pour trouver la vôtre."}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={localePath(locale, "/boutique")} className="inline-flex min-h-12 items-center gap-3 bg-gold-light px-6 text-xs font-semibold uppercase tracking-[0.12em] text-forest-deep transition-colors hover:bg-gold-pale">{locale === "ar" ? "تصفح العطور" : "Découvrir la boutique"}<IconArrowRight width={16} height={16} className="rtl:rotate-180" /></Link>
          <a href={`${CONTACT.whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-3 border border-gold-light/55 px-6 text-xs font-semibold uppercase tracking-[0.12em] text-gold-light transition-colors hover:bg-gold-light/10"><IconWhatsapp width={17} height={17} />{locale === "ar" ? "اطلب عبر واتساب" : "Commander sur WhatsApp"}</a>
        </div>
      </div>
      <div className="relative h-56 min-w-0 sm:h-72 md:h-[22rem] lg:h-[28rem]" aria-label={locale === "ar" ? "ثلاثة عطور من المتجر" : "Trois parfums du catalogue"}>
        <div aria-hidden className="absolute inset-x-[7%] bottom-[3%] h-[16%] rounded-[50%] bg-black/20 blur-2xl" />
        <div aria-hidden className="absolute bottom-[5%] start-[2%] h-[13%] w-[30%] bg-forest-soft/90 [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)] shadow-[0_18px_22px_rgba(0,0,0,.2)]" />
        <div aria-hidden className="absolute bottom-[5%] start-[35%] h-[19%] w-[30%] bg-forest-soft/90 [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)] shadow-[0_22px_26px_rgba(0,0,0,.22)]" />
        <div aria-hidden className="absolute bottom-[5%] end-[2%] h-[10%] w-[30%] bg-forest-soft/90 [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)] shadow-[0_15px_20px_rgba(0,0,0,.18)]" />
        <Image src="/img/ibraq/ibraq-reference-trio-cutout-clean.png" alt={locale === "ar" ? "ثلاثة عطور أصلية" : "Trois parfums originaux"} fill priority sizes="(max-width: 1024px) 92vw, 48vw" className="relative z-10 object-contain object-bottom drop-shadow-[0_24px_22px_rgba(0,0,0,.3)]" />
        <div aria-hidden className="absolute inset-x-[8%] bottom-0 z-20 h-px bg-gold-light/40" />
      </div>
    </div>
  </section>;
}
