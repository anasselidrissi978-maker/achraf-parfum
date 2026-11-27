import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublicCatalog } from "@/lib/public-catalog";
import { localePath } from "@/lib/locale";
import { normalizeGender } from "@/lib/perfume";
import { CONTACT } from "@/lib/nav";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo";
import { pageLocale } from "@/lib/server-locale";
import { ProductGrid } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/misc";
import { IconWhatsapp } from "@/components/ui/Icons";

const genders = [
  { value: "homme", productGender: "homme", fr: "Homme", ar: "رجال" },
  { value: "femme", productGender: "femme", fr: "Femme", ar: "نساء" },
  { value: "unisexe", productGender: "mixte", fr: "Mixte", ar: "للجنسين" },
] as const;

type SearchParams = Promise<{ genre?: string }>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const locale = await pageLocale();
  const { genre } = await searchParams;
  const selected = genders.find((gender) => gender.productGender === normalizeGender(genre));
  // Canonical toujours sur la page de base : le filtre ?genre= ne crée pas
  // de page distincte à indexer, pour éviter le contenu dupliqué.
  const url = localizedPageUrl(locale, "/ibraq");

  const title = locale === "ar"
    ? `عطور IBRAQ${selected ? ` ${selected.ar}` : " — رجال، نساء، للجنسين"} | Achraf Parfum`
    : `IBRAQ${selected ? ` ${selected.fr}` : " — Homme, Femme, Mixte"} | Achraf Parfum`;
  const description = locale === "ar"
    ? `اكتشف عطور IBRAQ${selected ? ` ${selected.ar}` : " للرجال والنساء وللجنسين"} لدى أشرف بارفان، مع التوصيل إلى جميع أنحاء المغرب والدفع عند الاستلام.`
    : `Découvrez la sélection IBRAQ${selected ? ` ${selected.fr}` : " Homme, Femme et Mixte"} chez Achraf Parfum. Livraison partout au Maroc, paiement à la livraison.`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: localizedAlternates("/ibraq"),
    },
    openGraph: {
      type: "website",
      url,
      title: "IBRAQ · Achraf Parfum",
      description,
    },
  };
}

export default async function IbraqPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const locale = await pageLocale();
  const { products } = await getPublicCatalog();
  const { genre } = await searchParams;
  // Accepte aussi ?genre=mixte, unisex…
  const selected = genders.find((gender) => gender.productGender === normalizeGender(genre));
  const ibraqProducts = products.filter((product) => product.house === "ibraq");
  const visibleProducts = selected
    ? ibraqProducts.filter((product) => product.gender === selected.productGender)
    : ibraqProducts;

  const pageUrl = localizedPageUrl(locale, "/ibraq");
  const breadcrumbItems = [
    { name: locale === "ar" ? "الرئيسية" : "Accueil", path: "/" },
    { name: "IBRAQ", path: "/ibraq" },
  ];
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#collection`,
    name: locale === "ar" ? "عطور IBRAQ" : "Parfums IBRAQ",
    description: locale === "ar"
      ? "عطور IBRAQ للرجال والنساء وللجنسين لدى أشرف بارفان."
      : "La sélection IBRAQ Homme, Femme et Mixte chez Achraf Parfum.",
    url: pageUrl,
  };
  // Toujours l'ensemble IBRAQ : le filtre ?genre= n'est pas une entité distincte.
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${pageUrl}#items`,
    numberOfItems: ibraqProducts.length,
    itemListElement: ibraqProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: localizedPageUrl(locale, `/parfum/${product.slug}`),
      name: product.name,
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: localizedPageUrl(locale, item.path),
    })),
  };

  const whatsappMessage = encodeURIComponent(
    locale === "ar"
      ? `السلام عليكم، أريد معرفة عطور IBRAQ ${selected?.ar ?? "المتوفرة"}.`
      : `Bonjour, je souhaite connaître les parfums IBRAQ ${selected?.fr ?? "disponibles"}.`,
  );

  return (
    <div className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="border-b border-forest/10 bg-cream py-10 sm:py-14">
        <div className="shell">
          <Breadcrumbs
            items={breadcrumbItems.map((item, index) => ({
              label: item.name,
              href: index === breadcrumbItems.length - 1 ? undefined : item.path,
            }))}
          />
          <div className="mt-6 flex flex-col items-center text-center">
            <Image
              src="/img/ibraq/mark.png"
              alt="Emblème officiel IBRAQ"
              width={82}
              height={100}
              priority
              className="h-16 w-auto object-contain"
            />
            <h1 className="mt-5 font-display text-[2.6rem] font-medium leading-none tracking-[0.2em] text-forest-deep sm:text-[3.4rem]">IBRAQ</h1>
            <p className="mt-2 text-xl text-gold-dark" lang="ar" dir="rtl">إبراق</p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {locale === "ar"
                ? "اختر الفئة المناسبة لعرض عطور IBRAQ فقط."
                : "Choisissez une catégorie pour afficher uniquement les parfums IBRAQ correspondants."}
            </p>
          </div>
        </div>
      </section>

      <section className="shell pt-8 sm:pt-10">
        <nav aria-label={locale === "ar" ? "فئات IBRAQ" : "Catégories IBRAQ"}>
          <ul className="grid grid-cols-3 gap-2 sm:mx-auto sm:max-w-2xl sm:gap-3">
            {genders.map((gender) => {
              const active = selected?.value === gender.value;
              return (
                <li key={gender.value}>
                  <Link
                    href={localePath(locale, `/ibraq?genre=${gender.value}`)}
                    aria-current={active ? "page" : undefined}
                    className={active
                      ? "grid min-h-12 place-items-center bg-forest px-2 text-xs font-semibold text-white sm:text-sm"
                      : "grid min-h-12 place-items-center border border-forest/15 bg-white px-2 text-xs font-semibold text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-white sm:text-sm"}
                  >
                    {gender[locale]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {visibleProducts.length > 0 ? (
          <ProductGrid products={visibleProducts} className="mt-12" />
        ) : (
          <div className="mx-auto mt-12 max-w-xl border border-forest/10 bg-white p-7 text-center sm:p-10">
            <h2 className="font-display text-[1.8rem] font-normal text-forest-deep">IBRAQ{selected ? ` · ${selected[locale]}` : ""}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {locale === "ar"
                ? "لم يتم نشر منتجات هذه الفئة في الكتالوج بعد. تواصل معنا لمعرفة المنتجات المتوفرة."
                : "Aucun produit de cette catégorie n’est encore publié dans le catalogue. Contactez-nous pour connaître les références disponibles."}
            </p>
            <a
              href={`${CONTACT.whatsapp}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-3 bg-forest px-6 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:bg-forest-soft"
            >
              <IconWhatsapp width={18} height={18} />
              WhatsApp
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
