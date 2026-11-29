import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublicCatalog } from "@/lib/public-catalog";
import { localePath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { Breadcrumbs } from "@/components/ui/misc";

export const metadata: Metadata = {
  title: "À propos d’Achraf Parfum",
  description: "Découvrez Achraf Parfum, parfumerie indépendante multimarque à Casablanca, sa sélection de parfums et sa boutique à Oulfa.",
};

export default async function AProposPage() {
  const locale = await pageLocale();
  const ar = locale === "ar";
  const { products, brands } = await getPublicCatalog();
  const activeBrands = brands.filter((brand) => brand.count > 0);
  const image = products[0]?.images.hero;
  return <><div className="shell pt-8"><Breadcrumbs items={[{ label: ar ? "الرئيسية" : "Accueil", href: "/" }, { label: ar ? "من نحن" : "À propos" }]} /></div>
    <main><section className="shell grid items-center gap-9 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20"><div><p className="eyebrow">Achraf Parfum · Casablanca</p><h1 className="mt-4 text-d2">{ar ? "متجر عطور مستقل" : "Une parfumerie indépendante"}</h1><p className="mt-6 max-w-xl text-base leading-8 text-muted">{ar ? "نجمع عطور علامات متعددة في متجر واحد. تعرض صفحات المنتجات اسم العلامة والصور والتفاصيل المتاحة لتختار العطر الذي يناسبك." : "Achraf Parfum réunit plusieurs maisons de parfum dans une même boutique. Chaque fiche présente la marque, les photos et les informations disponibles pour vous aider à choisir."}</p><p className="mt-4 max-w-xl text-base leading-8 text-muted">{ar ? "تسوق عبر الموقع أو اطلب المشورة عبر واتساب. نوصّل الطلبات إلى المنزل في المغرب، ويمكنك أيضاً زيارة متجرنا في أولفا بالدار البيضاء." : "Commandez sur le site ou demandez conseil sur WhatsApp. Nous livrons les commandes à domicile au Maroc. Vous pouvez aussi visiter notre boutique à Oulfa, Casablanca."}</p><div className="mt-7 flex flex-wrap gap-3"><Link href={localePath(locale, "/boutique")} className="inline-flex min-h-11 items-center bg-forest px-5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory">{ar ? "تصفح العطور" : "Voir les parfums"}</Link><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center border border-forest/20 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-forest">WhatsApp</a></div></div>{image && <div className="relative aspect-square overflow-hidden bg-cream"><Image src={image} alt={ar ? "عطر من المجموعة" : "Parfum de la sélection Achraf Parfum"} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-6" /></div>}</section>
    <section className="border-y border-forest/10 bg-forest-tint py-12 sm:py-16"><div className="shell"><p className="eyebrow">{ar ? "المجموعة" : "Notre sélection"}</p><h2 className="mt-3 text-d4">{ar ? "علامات متوفرة في المتجر" : "Des maisons présentes au catalogue"}</h2><ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{activeBrands.map((brand) => <li key={brand.id}><Link href={localePath(locale, brand.slug === "ibraq" ? "/ibraq" : `/boutique?maison=${encodeURIComponent(brand.slug)}`)} className="flex min-h-16 items-center justify-between border border-forest/12 bg-ivory px-5 text-sm text-forest-deep hover:border-gold-dark"><span>{brand.name}</span><span className="text-xs text-muted">{brand.count}</span></Link></li>)}</ul></div></section>
    <section className="shell grid gap-7 py-14 sm:grid-cols-2 sm:py-20"><div><p className="eyebrow">{ar ? "المتجر" : "La boutique"}</p><h2 className="mt-3 text-d4">{ar ? "زورونا في الدار البيضاء" : "Rendez-nous visite à Casablanca"}</h2><p className="mt-4 text-sm leading-7 text-muted">{CONTACT.address}<br />{CONTACT.hours}</p></div><div className="flex items-center"><a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center border border-forest/20 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-forest">{ar ? "البحث على الخريطة" : "Rechercher sur la carte"}</a></div></section></main></>;
}
