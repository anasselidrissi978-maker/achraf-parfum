import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { localePath, type Locale } from "@/lib/locale";

const groups = [
  { gender: "homme", href: "/collections/homme", fr: "Parfums homme", ar: "عطور رجالية" },
  { gender: "femme", href: "/collections/femme", fr: "Parfums femme", ar: "عطور نسائية" },
  { gender: "mixte", href: "/collections/unisexe", fr: "Parfums mixtes", ar: "عطور مشتركة" },
] as const;

export function Categories({ locale, products }: { locale: Locale; products: Product[] }) {
  const available = groups.map((group) => ({ ...group, matches: products.filter((product) => product.gender === group.gender) })).filter((group) => group.matches.length);
  if (!available.length) return null;
  return <section className="bg-ivory py-14 sm:py-20"><div className="shell"><p className="eyebrow">{locale === "ar" ? "تصفح حسب الفئة" : "Explorer"}</p><h2 className="mt-3 text-d3">{locale === "ar" ? "فئات العطور" : "Choisissez votre univers"}</h2><div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">{available.map((group) => <Link key={group.gender} href={localePath(locale, group.href)} className="group relative block overflow-hidden bg-cream"><div className="relative aspect-[4/3] sm:aspect-[3/4]"><Image src={group.matches[0].images.card} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-contain p-4 transition-transform duration-500 group-hover:scale-105" /></div><div className="flex items-end justify-between gap-3 bg-forest-deep px-5 py-4 text-ivory"><div><h3 className="font-display text-2xl text-ivory">{locale === "ar" ? group.ar : group.fr}</h3><p className="mt-1 text-xs text-cream/70">{group.matches.length} {locale === "ar" ? "عطر" : "parfums"}</p></div><span aria-hidden className="text-gold-light">↗</span></div></Link>)}</div></div></section>;
}
