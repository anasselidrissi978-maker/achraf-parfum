import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { localePath, type Locale } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { IconArrowRight, IconWhatsapp } from "@/components/ui/Icons";

export function Hero({ locale }: { locale: Locale; products: Product[] }) {
  const message = encodeURIComponent(
    locale === "ar"
      ? "السلام عليكم، أريد نصيحة لاختيار عطر من متجركم."
      : "Bonjour, je souhaite un conseil pour choisir un parfum dans votre boutique.",
  );

  return (
    <section className="relative isolate overflow-hidden bg-[#041b13] text-ivory">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_42%,#14563b_0%,#082e20_34%,#041b13_76%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_top,rgba(2,14,9,.4),transparent)]" />

      <div className="shell-wide relative grid items-center gap-2 pb-2 pt-9 sm:pt-12 md:min-h-[31rem] md:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] md:gap-0 md:py-7 lg:min-h-[34rem] xl:min-h-[38rem]">
        <div className="relative z-10 max-w-[37rem] pb-3 lg:py-8">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.27em] text-gold-light sm:text-xs">
            Achraf Parfum · Casablanca
          </p>
          <h1 className="mt-5 max-w-[12ch] font-display text-[clamp(3.1rem,6vw,6rem)] font-normal leading-[0.91] text-ivory lg:mt-6">
            {locale === "ar" ? "عطور تختارها على ذوقك" : "Le parfum qui vous ressemble"}
          </h1>
          <p className="mt-5 max-w-[35rem] text-sm leading-[1.75] text-cream/85 sm:text-base lg:mt-6">
            {locale === "ar"
              ? "مجموعة مختارة من دور عطور متعددة. اكتشف عطور الرجال والنساء والعطور المشتركة، واستشرنا لاختيار عطرك."
              : "Une parfumerie indépendante, plusieurs maisons et des fragrances pour chaque envie. Découvrez notre sélection et demandez conseil pour trouver la vôtre."}
          </p>
          <div className="mt-7 flex w-full max-w-[22rem] flex-col gap-3 lg:mt-8">
            <Link
              href={localePath(locale, "/boutique")}
              className="inline-flex min-h-13 items-center justify-between gap-4 rounded-[2px] bg-gold-light px-6 text-[0.69rem] font-semibold uppercase tracking-[0.14em] text-forest-deep transition-colors hover:bg-gold-pale sm:min-h-14"
            >
              {locale === "ar" ? "تصفح العطور" : "Découvrir la boutique"}
              <IconArrowRight width={19} height={19} className="shrink-0 rtl:rotate-180" />
            </Link>
            <a
              href={`${CONTACT.whatsapp}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-3 rounded-[2px] border border-gold-light/80 px-5 text-[0.69rem] font-semibold uppercase tracking-[0.13em] text-gold-light transition-colors hover:bg-gold-light/10 sm:min-h-14"
            >
              <IconWhatsapp width={19} height={19} className="shrink-0" />
              {locale === "ar" ? "اطلب عبر واتساب" : "Commander sur WhatsApp"}
            </a>
          </div>
        </div>

        <div className="relative z-0 min-w-0 self-end" aria-label={locale === "ar" ? "ثلاثة عطور على منصات زمردية" : "Trois parfums sur podiums émeraude"}>
          <Image
            src="/img/hero/emerald-perfume-trio.webp"
            alt={locale === "ar" ? "عطور Emerald Soul Diamond ومسك وBeyond Me مع الزهور والتوابل" : "Flacons Emerald Soul Diamond, Misk et Beyond Me, accompagnés de fleurs et d'épices"}
            width={1672}
            height={941}
            priority
            sizes="(max-width: 639px) 120vw, (max-width: 1023px) 92vw, 62vw"
            className="pointer-events-none relative block h-auto w-[120%] max-w-none -translate-x-[8%] select-none [mask-image:radial-gradient(ellipse_72%_75%_at_50%_55%,#000_62%,transparent_100%)] sm:w-full sm:translate-x-0 md:w-[125%] md:-translate-x-[8%] rtl:translate-x-[8%] sm:rtl:translate-x-0 md:rtl:translate-x-[8%]"
          />
        </div>
      </div>
    </section>
  );
}
