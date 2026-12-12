import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublicCatalog } from "@/lib/public-catalog";
import { localePath } from "@/lib/locale";
import { normalizeGender } from "@/lib/perfume";
import { CONTACT } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo";
import { ProductGrid } from "@/components/product/ProductCard";
import { IconWhatsapp } from "@/components/ui/Icons";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await pageLocale();
  return {
    title: locale === "ar" ? "عطور إبراق IBRAQ في المغرب" : "IBRAQ Maroc | Parfums femme et mixtes",
    description: locale === "ar"
      ? "اكتشف عطور إبراق IBRAQ المدرجة لدى أشرف بارفان في المغرب، ومنها العطور النسائية والمشتركة. راجع تفاصيل كل منتج أو زر متجرنا بأولفا، الدار البيضاء."
      : "Découvrez les parfums IBRAQ proposés par Achraf Parfum au Maroc, dont les références femme et mixtes. Consultez les fiches produits ou visitez notre parfumerie à Oulfa, Casablanca.",
    alternates: { canonical: localizedPageUrl(locale, "/ibraq"), languages: localizedAlternates("/ibraq") },
  };
}

const genders = [
  { value: "homme", productGender: "homme", fr: "Homme", ar: "رجال" },
  { value: "femme", productGender: "femme", fr: "Femme", ar: "نساء" },
  { value: "unisexe", productGender: "mixte", fr: "Mixte", ar: "للجنسين" },
] as const;

export default async function IbraqPage({
  searchParams,
}: {
  searchParams: Promise<{ genre?: string }>;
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

  const whatsappMessage = encodeURIComponent(
    locale === "ar"
      ? `السلام عليكم، أريد معرفة عطور IBRAQ ${selected?.ar ?? "المتوفرة"}.`
      : `Bonjour, je souhaite connaître les parfums IBRAQ ${selected?.fr ?? "disponibles"}.`,
  );
  const pageUrl = localizedPageUrl(locale, "/ibraq");
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#collection`,
    name: locale === "ar" ? "عطور إبراق IBRAQ في المغرب" : "Parfums IBRAQ au Maroc",
    url: pageUrl,
    inLanguage: locale === "ar" ? "ar-MA" : "fr-MA",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: ibraqProducts.length,
      itemListElement: ibraqProducts.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.name,
        url: localizedPageUrl(locale, `/parfum/${product.slug}`),
      })),
    },
  };

  return (
    <div className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="border-b border-forest/10 bg-cream py-10 sm:py-14">
        <div className="shell flex flex-col items-center text-center">
          <Image
            src="/img/ibraq/mark.png"
            alt="Emblème officiel IBRAQ"
            width={82}
            height={100}
            priority
            className="h-16 w-auto object-contain"
          />
          <h1 className="mt-5 font-display text-[2.6rem] font-medium leading-none tracking-[0.2em] text-forest-deep sm:text-[3.4rem]">{locale === "ar" ? "عطور إبراق IBRAQ" : "Parfums IBRAQ"}</h1>
          <p className="mt-2 text-xl text-gold-dark" lang="ar" dir="rtl">إبراق</p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {locale === "ar"
              ? "تصفح عطور إبراق الموجودة في كتالوج أشرف بارفان بالمغرب. اختر الفئة المناسبة، ثم افتح بطاقة العطر لمعرفة تفاصيله. يمكنكم زيارة متجرنا في أولفا، الدار البيضاء."
              : "Retrouvez les références IBRAQ de notre catalogue au Maroc. Filtrez par catégorie, puis consultez chaque fiche pour connaître les détails publiés. Notre parfumerie se trouve à Oulfa, Casablanca."}
          </p>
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
                    {locale === "ar" ? `عطور إبراق ${gender.ar}` : `IBRAQ ${gender.fr.toLowerCase()}`}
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
