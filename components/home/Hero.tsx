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
  title: { fr: "Votre parfum, votre couronne d’élégance", ar: "عطرك.. تاج أناقتك" },
  shop: { fr: "Découvrir la boutique", ar: "اكتشف المتجر" },
  order: { fr: "Commander IBRAQ", ar: "اطلب إبراق" },
};

export function Hero() {
  const locale = getLocaleFromPathname(usePathname());
  const alternateLocale = locale === "fr" ? "ar" : "fr";
  const message = encodeURIComponent(
    locale === "ar"
      ? "السلام عليكم، أريد الاستفسار عن عطور إبراق المتوفرة."
      : "Bonjour, je souhaite connaître les parfums IBRAQ disponibles.",
  );

  return (
    <section id="ibraq" className="relative isolate h-[60rem] overflow-hidden bg-[#ead8bb] min-[430px]:h-[64rem] lg:h-[48rem] xl:h-[50rem]">
      <Image
        src="/img/hero/ibraq-scene-mobile.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center lg:hidden"
      />
      <Image
        src="/img/hero/ibraq-scene-desktop.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-center lg:block"
      />

      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-[#f8ecd5]/8 via-transparent to-[#6b5128]/5 lg:bg-linear-to-r lg:from-[#f7ead3]/20 lg:via-transparent lg:to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, ease }}
        className="absolute inset-x-5 top-8 z-20 mx-auto max-w-[34rem] text-center sm:inset-x-8 sm:top-10 lg:bottom-auto lg:left-[clamp(3rem,5vw,6rem)] lg:right-auto lg:top-[3.4rem] lg:mx-0 lg:w-[38%] lg:max-w-[32rem] lg:text-start xl:top-[4rem]"
      >
        <div className="flex flex-col items-center lg:items-start">
          <Image
            src="/img/ibraq/mark.png"
            alt="Emblème officiel IBRAQ"
            width={72}
            height={88}
            priority
            className="h-12 w-auto object-contain sm:h-14 lg:h-16"
          />
          <p className="mt-1 font-display text-[2.85rem] font-medium leading-none tracking-[0.2em] text-forest-deep sm:text-[3.25rem] lg:text-[4rem]">IBRAQ</p>
          <p lang="ar" dir="rtl" className="mt-1 font-display text-[1.6rem] leading-none text-forest-deep lg:text-[2rem]">إبراق</p>
        </div>

        <div className="mx-auto mt-5 h-px w-16 bg-gold/65 lg:mx-0 lg:mt-6 lg:w-20" />

        <h1 className="mx-0 mt-5 max-w-[11.5ch] text-start text-[2.7rem] leading-[0.94] text-forest-deep sm:text-[3.15rem] lg:mt-6 lg:max-w-[11.8ch] lg:text-[4.25rem] xl:text-[4.55rem]">
          {copy.title[locale]}
        </h1>
        <p
          lang={alternateLocale}
          dir={alternateLocale === "ar" ? "rtl" : "ltr"}
          className="mx-0 mt-4 w-fit font-display text-[1.55rem] leading-snug text-[#9b7541] sm:text-[1.75rem] lg:mt-5 lg:text-[1.9rem]"
        >
          {copy.title[alternateLocale]}
        </p>

        <div className="mx-auto mt-6 flex max-w-[21rem] flex-col gap-3 sm:max-w-[23rem] lg:mx-0 lg:mt-7 lg:w-[22rem]">
          <Link
            href={localePath(locale, "/boutique")}
            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-forest px-6 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-white shadow-[0_10px_26px_rgba(7,31,24,.12)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-forest-soft"
          >
            {copy.shop[locale]}
            <IconArrowRight width={16} height={16} className="transition-transform duration-500 group-hover:translate-x-1 rtl:rotate-180" />
          </Link>
          <a
            href={`${CONTACT.whatsapp}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-sm border border-forest/40 bg-[#f8edda]/65 px-6 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-forest backdrop-blur-[2px] transition-all duration-500 hover:-translate-y-0.5 hover:bg-ivory"
          >
            <IconWhatsapp width={17} height={17} />
            {copy.order[locale]}
          </a>
        </div>
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-100"
        aria-label={locale === "ar" ? "عطرا إبراق: فرنش توباكو وبلو دايموند أكوا" : "Parfums IBRAQ : French Tobacco et Blue Diamond Aqua"}
      >
        <div className="absolute bottom-[8%] right-[25%] h-[33%] w-[53%] sm:right-[27%] sm:h-[35%] lg:bottom-[3%] lg:left-[45%] lg:right-auto lg:h-[67%] lg:w-[30%]">
          <Image
            src="/img/ibraq/french-tobacco-cutout.png"
            alt="French Tobacco, parfum original IBRAQ"
            fill
            priority
            sizes="(max-width:1024px) 53vw,30vw"
            className="object-cover object-center opacity-100 drop-shadow-[0_28px_24px_rgba(65,48,25,.34)]"
          />
        </div>
        <div className="absolute bottom-[7.5%] right-[-1%] h-[27%] w-[43%] sm:right-[1%] sm:h-[29%] lg:bottom-[3.5%] lg:left-[69%] lg:right-auto lg:h-[48%] lg:w-[23%]">
          <Image
            src="/img/ibraq/blue-diamond-cutout.png"
            alt="Blue Diamond Aqua, parfum original IBRAQ"
            fill
            priority
            sizes="(max-width:1024px) 43vw,23vw"
            className="object-cover object-center opacity-100 drop-shadow-[0_24px_20px_rgba(65,48,25,.34)]"
          />
        </div>
      </div>

      <div aria-hidden className="absolute inset-x-0 bottom-0 z-30 h-px bg-gold/35" />
    </section>
  );
}
