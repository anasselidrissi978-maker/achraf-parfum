"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconArrowRight, IconWhatsapp } from "@/components/ui/Icons";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";

const ease = [0.16, 1, 0.3, 1] as const;
const copy = {
  eyebrow: { fr: "Maison de parfum depuis 1929", ar: "دار عطور منذ عام 1929" },
  title: { fr: "Une signature qui ne s’oublie pas", ar: "عطر يترك بصمة لا تُنسى" },
  body: { fr: "Découvrez l’univers IBRAQ chez Achraf Parfum. Des créations orientales au caractère affirmé, sélectionnées pour leur élégance.", ar: "اكتشف عالم إبراق لدى أشرف للعطور. عطور شرقية فاخرة بحضور مميز وأناقة لا تُنسى." },
  shop: { fr: "Découvrir la boutique", ar: "اكتشف المتجر" },
  order: { fr: "Commander IBRAQ", ar: "اطلب إبراق" },
};

export function Hero() {
  const locale = getLocaleFromPathname(usePathname());
  const message = encodeURIComponent(locale === "ar" ? "السلام عليكم، أريد الاستفسار عن عطور إبراق المتوفرة." : "Bonjour, je souhaite connaître les parfums IBRAQ disponibles.");
  return (
    <section id="ibraq" className="relative isolate overflow-hidden border-b border-forest/10 bg-cream">
      <div aria-hidden className="absolute -left-24 top-10 size-72 rounded-full bg-[#d8c39d]/25 blur-3xl" />
      <div aria-hidden className="absolute -right-20 bottom-0 size-80 rounded-full bg-forest/10 blur-3xl" />
      <div className="shell relative grid min-h-[calc(100svh-9rem)] items-center gap-10 py-12 sm:py-16 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }} className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-4 text-forest-deep">
            <Image src="/img/ibraq/mark.png" alt="Emblème officiel IBRAQ" width={72} height={88} priority className="h-14 w-auto object-contain sm:h-16" />
            <div className="border-s border-forest/20 ps-4"><p className="font-display text-[2.45rem] font-medium leading-none tracking-[0.2em] sm:text-[3rem]">IBRAQ</p><p lang="ar" dir="rtl" className="mt-1 text-xl leading-none">إبراق</p></div>
          </div>
          <p className="mt-9 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[#8a6541]">{copy.eyebrow[locale]}</p>
          <h1 className="mt-5 max-w-xl text-[clamp(2.8rem,8.5vw,6.2rem)] leading-[0.9] text-forest-deep">{copy.title[locale]}</h1>
          <p lang={locale === "fr" ? "ar" : "fr"} dir={locale === "fr" ? "rtl" : "ltr"} className="mt-5 max-w-xl font-display text-[1.6rem] leading-snug text-[#8b6543] sm:text-[1.9rem]">{locale === "fr" ? copy.title.ar : copy.title.fr}</p>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#4b4037]/75">{copy.body[locale]}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={localePath(locale, "/boutique")} className="inline-flex min-h-13 items-center justify-center gap-3 bg-forest px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-forest-soft">{copy.shop[locale]}<IconArrowRight width={16} height={16} /></Link>
            <a href={`${CONTACT.whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center justify-center gap-3 border border-forest/30 bg-white/45 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors duration-300 hover:bg-white"><IconWhatsapp width={17} height={17} />{copy.order[locale]}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.15, ease }} className="relative mx-auto h-[25rem] w-full max-w-[42rem] sm:h-[34rem] lg:h-[42rem]">
          <div className="absolute inset-x-[10%] bottom-2 top-0 overflow-hidden bg-white shadow-[0_32px_80px_-40px_rgba(7,31,24,0.42)] sm:inset-x-[12%]"><Image src="/img/ibraq/french-tobacco.png" alt="French Tobacco, parfum original IBRAQ" fill priority sizes="(max-width:1024px) 80vw,42vw" className="object-cover" /></div>
          <div className="absolute bottom-0 left-0 w-[42%] overflow-hidden border-[6px] border-cream bg-black shadow-xl sm:border-[10px]"><Image src="/img/ibraq/blue-diamond-editorial.jpg" alt="Blue Diamond Aqua, parfum original IBRAQ" width={1000} height={1000} className="aspect-square w-full object-cover" /></div>
          <div className="absolute right-0 top-[12%] w-[34%] overflow-hidden border-[6px] border-cream bg-white shadow-xl sm:border-[10px]"><Image src="/img/ibraq/blue-diamond.png" alt="Flacon Blue Diamond Aqua par IBRAQ" width={1000} height={1000} className="aspect-square w-full object-cover" /></div>
          <p className="absolute bottom-5 right-3 bg-forest px-4 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold-pale sm:right-0">{locale === "ar" ? "اختيار الشهر · French Tobacco" : "Sélection du mois · French Tobacco"}</p>
        </motion.div>
      </div>
    </section>
  );
}
