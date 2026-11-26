import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/catalog";
import { getPublicCatalog } from "@/lib/public-catalog";
import { COLLECTION_COVER } from "@/lib/covers";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";
import { Breadcrumbs } from "@/components/ui/misc";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const collectionAr: Record<string, { title: string; kicker: string; description: string }> = {
  homme: { title: "عطور رجالية", kicker: "له", description: "أخشاب وتوابل وروائح منعشة." },
  femme: { title: "عطور نسائية", kicker: "لها", description: "أزهار وروائح حلوة وعطور أنيقة." },
  unisexe: { title: "عطور للجميع", kicker: "للجميع", description: "عطور تناسب مختلف الأذواق." },
  orientale: { title: "عطور شرقية", kicker: "تراث الشرق", description: "العود والعنبر والبخور والورد." },
  niche: { title: "عطور نيش", kicker: "اختيارات مميزة", description: "تركيبات عطرية متنوعة ومميزة." },
  luxe: { title: "عطور فاخرة", kicker: "اختيارات فاخرة", description: "مستخلصات عطرية مختارة." },
  ete: { title: "عطور الصيف", kicker: "أيام مشمسة", description: "روائح منعشة وخفيفة." },
  hiver: { title: "عطور الشتاء", kicker: "أيام باردة", description: "العنبر والأخشاب والروائح الدافئة." },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await pageLocale();
  return locale === "ar"
    ? { title: "مجموعات العطور", description: "تصفح مجموعات العطور المتوفرة حاليًا لدى أشرف بارفان." }
    : { title: "Nos collections", description: "Parcourez les collections de parfums actuellement disponibles chez Achraf Parfum." };
}

export default async function CollectionsPage() {
  const locale = await pageLocale();
  const { products } = await getPublicCatalog();
  const availableCollections = collections
    .map((collection) => ({ collection, count: products.filter(collection.filter).length }))
    .filter(({ count }) => count > 0);
  return (
    <>
      <div className="shell pt-8">
        <Breadcrumbs items={[{ label: locale === "ar" ? "الرئيسية" : "Accueil", href: "/" }, { label: locale === "ar" ? "المجموعات" : "Collections" }]} />
      </div>

      <section className="shell pb-14 pt-12 lg:pt-20">
        <Reveal>
          <p className="eyebrow">{locale === "ar" ? "مجموعاتنا" : "Nos univers"}</p>
          <h1 className="mt-3.5 text-d3">
            {locale === "ar" ? "مجموعات العطور المتوفرة" : <>Nos <span className="display-italic text-gold-dark">collections</span></>}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            {locale === "ar"
              ? "اكتشف مجموعات العطور المتوفرة حاليًا في متجرنا."
              : "Explorez les collections de parfums disponibles dans notre catalogue actuel."}
          </p>
        </Reveal>
      </section>

      <section className="pb-[var(--spacing-section)]">
        <div className="shell">
          <Stagger className="grid gap-px bg-forest/10 sm:grid-cols-2 lg:grid-cols-4" step={0.05}>
            {availableCollections.map(({ collection: c, count: n }) => {
              return (
                <StaggerItem key={c.slug}>
                  <Link
                    href={localePath(locale, `/collections/${c.slug}`)}
                    className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden bg-ivory p-7"
                  >
                    <Image
                      src={COLLECTION_COVER[c.slug]}
                      alt={c.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-expo)] group-hover:scale-[1.07]"
                    />
                    <span
                      className="absolute inset-0 transition-opacity duration-700"
                      style={{
                        background: `linear-gradient(to top, ${c.tone}f2 8%, ${c.tone}99 45%, ${c.tone}33)`,
                      }}
                    />
                    <div className="relative">
                      <p className="text-2xs uppercase tracking-[0.2em] text-gold-light">
                        {locale === "ar" ? collectionAr[c.slug].kicker : c.kicker}
                      </p>
                      <h2 className="mt-2.5 font-display text-[1.85rem] font-light leading-tight text-cream">
                        {locale === "ar" ? collectionAr[c.slug].title : c.title.replace("Collection ", "")}
                      </h2>
                      <p className="mt-2 text-sm leading-snug text-cream/70">
                        {locale === "ar" ? collectionAr[c.slug].description : c.description}
                      </p>
                      <p className="tnum mt-4 text-2xs uppercase tracking-[0.16em] text-cream/45">
                        {n} {locale === "ar" ? "عطر" : "parfums"}
                      </p>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
    </>
  );
}
