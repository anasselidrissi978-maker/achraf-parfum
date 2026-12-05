import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicCatalog } from "@/lib/public-catalog";
import { articleCategory, articles, getArticle } from "@/lib/data/journal";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo";
import { pageLocale } from "@/lib/server-locale";
import { formatDate } from "@/lib/utils";
import { ProductRail } from "@/components/product/ProductRail";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { Crown } from "@/components/ui/Logo";
import { Breadcrumbs } from "@/components/ui/misc";
import { RuleGold } from "@/components/ui/primitives";
import { ParallaxMedia, Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await pageLocale();
  const a = getArticle(slug, locale);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: localizedPageUrl(locale, `/journal/${a.slug}`), languages: localizedAlternates(`/journal/${a.slug}`) },
    openGraph: {
      type: "article",
      url: localizedPageUrl(locale, `/journal/${a.slug}`),
      title: a.title,
      description: a.excerpt,
      publishedTime: a.date,
      images: [{ url: a.cover, width: 1200, height: 675, alt: a.title }],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await pageLocale();
  const tr = (fr: string, ar: string) => locale === "ar" ? ar : fr;
  const a = getArticle(slug, locale);
  if (!a) notFound();

  const { products } = await getPublicCatalog();
  const related = a.slug === "choisir-parfum-gissah-maroc"
    ? products.filter((product) => product.house === "gissah")
    : a.slug === "choisir-parfum-arabe-maroc"
    ? products.filter((product) => ["ibraq", "maison-asrar", "riiffs-perfumes", "gissah", "gulf-orchid"].includes(product.house))
    : a.slug.includes("mixte") ? products.filter((product) => product.gender === "mixte") : products;
  const guideLinks: { path: string; fr: string; ar: string; brand?: string; productSlug?: string }[] = a.slug === "choisir-parfum-gissah-maroc"
    ? [
        { path: "/maisons/gissah", brand: "gissah", fr: "Tous les parfums GISSAH", ar: "جميع عطور GISSAH" },
        { path: "/parfum/akoya", productSlug: "akoya", fr: "Fiche AKOYA", ar: "صفحة AKOYA" },
        { path: "/contact", fr: "Demander conseil à Oulfa", ar: "اطلب المشورة في أولفا" },
      ]
    : a.slug === "choisir-parfum-arabe-maroc"
    ? [
        { path: "/ibraq", brand: "ibraq", fr: "Parfums IBRAQ", ar: "عطور IBRAQ" },
        { path: "/maisons/maison-asrar", brand: "maison-asrar", fr: "Maison Asrar", ar: "Maison Asrar" },
        { path: "/maisons/riiffs-perfumes", brand: "riiffs-perfumes", fr: "Riiffs", ar: "Riiffs" },
        { path: "/maisons/gissah", brand: "gissah", fr: "GISSAH", ar: "GISSAH" },
        { path: "/maisons/gulf-orchid", brand: "gulf-orchid", fr: "Gulf Orchid", ar: "Gulf Orchid" },
      ].filter((link) => products.some((product) => product.house === link.brand))
    : a.slug === "reconnaitre-parfum-original-maroc"
      ? [
          { path: "/politiques/retours", fr: "Politique de retour", ar: "سياسة الإرجاع" },
          { path: "/politiques/authenticite", fr: "Authenticité et garantie", ar: "الأصالة والضمان" },
          { path: "/contact", fr: "Contacter la boutique", ar: "تواصل مع المتجر" },
        ]
      : [];
  const visibleGuideLinks = guideLinks.filter((link) =>
    (!link.brand || products.some((product) => product.house === link.brand)) &&
    (!link.productSlug || products.some((product) => product.slug === link.productSlug))
  );
  const others = articles.filter((x) => x.slug !== slug).sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category)).slice(0, 3).map((item) => getArticle(item.slug, locale)!);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [{
    "@type": "BlogPosting",
    inLanguage: locale,
    headline: a.title,
    description: a.excerpt,
    image: new URL(a.cover, SITE.url).href,
    datePublished: a.date,
    dateModified: a.modified ?? a.date,
    author: { "@type": "Organization", name: a.author },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    mainEntityOfPage: localizedPageUrl(locale, `/journal/${a.slug}`),
    }, {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: tr("Accueil", "الرئيسية"), item: localizedPageUrl(locale, "/") },
        { "@type": "ListItem", position: 2, name: tr("Journal", "المجلة"), item: localizedPageUrl(locale, "/journal") },
        { "@type": "ListItem", position: 3, name: a.title, item: localizedPageUrl(locale, `/journal/${a.slug}`) },
      ],
    }],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* En-tête */}
      <header className="shell pb-10 pt-8">
        <Breadcrumbs
          items={[
            { label: tr("Accueil", "الرئيسية"), href: "/" },
            { label: tr("Journal", "المجلة"), href: "/journal" },
            { label: articleCategory(a.category, locale) },
          ]}
        />

        <Reveal className="mx-auto mt-12 max-w-3xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-2xs uppercase tracking-[0.18em]">
            <span className="text-gold-dark">{articleCategory(a.category, locale)}</span>
            <span className="size-1 rotate-45 bg-gold" />
            <span className="text-muted">{formatDate(a.date, locale)}</span>
            <span className="size-1 rotate-45 bg-gold" />
            <span className="text-muted">{a.readTime} {tr("min de lecture", "دقائق قراءة")}</span>
          </div>

          <h1 className="mt-7 text-d2">{a.title}</h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            {a.excerpt}
          </p>

          <p className="mt-7 text-2xs uppercase tracking-[0.16em] text-faint">
            {tr("Par", "بقلم")} {a.author}
          </p>
        </Reveal>
      </header>

      {/* Visuel */}
      <ParallaxMedia className="relative mx-auto max-h-[70vh] w-full max-w-[100rem] overflow-hidden">
        <Image
          src={a.cover}
          alt={a.title}
          width={2000}
          height={1125}
          priority
          sizes="100vw"
          className="ratio-wide w-full object-cover"
        />
      </ParallaxMedia>

      {/* Corps */}
      <article className="shell py-[var(--spacing-section)]">
        <div className="mx-auto max-w-[44rem]">
          {a.body.map((block, i) => {
            if (block.h) {
              return (
                <Reveal key={i}>
                  <h2 className="mt-14 font-display text-[1.9rem] font-light leading-snug first:mt-0">
                    {block.h}
                  </h2>
                </Reveal>
              );
            }
            if (block.quote) {
              return (
                <Reveal key={i}>
                  <blockquote className="my-12 border-s-2 border-gold ps-7">
                    <p className="font-display text-[1.65rem] font-light italic leading-snug text-forest">
                      {block.quote}
                    </p>
                  </blockquote>
                </Reveal>
              );
            }
            if (block.list) {
              return (
                <Reveal key={i}>
                  <ul className="mt-6 space-y-3">
                    {block.list.map((li, j) => (
                      <li key={j} className="flex gap-3.5 text-lg leading-relaxed text-ink-soft">
                        <span className="mt-3 size-1.5 shrink-0 rotate-45 bg-gold" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            }
            return (
              <Reveal key={i}>
                <p className="mt-6 text-lg leading-[1.75] text-ink-soft">{block.p}</p>
              </Reveal>
            );
          })}

          {visibleGuideLinks.length > 0 && <nav aria-label={tr("Liens utiles", "روابط مفيدة")} className="mt-10 border-t border-forest/10 pt-6">
            <h2 className="text-d4">{tr("Pour aller plus loin", "لمزيد من المعلومات")}</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {visibleGuideLinks.map((link) => <li key={link.path}>
                <Link href={localePath(locale, link.path)} className="text-sm text-gold-dark underline underline-offset-4">
                  {locale === "ar" ? link.ar : link.fr}
                </Link>
              </li>)}
            </ul>
          </nav>}

          <div className="mt-16 flex justify-center">
            <Crown className="h-4" />
          </div>

          <RuleGold className="mt-10" />

          {/* Signature */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm text-muted">
              {tr("Écrit par", "بقلم")} <strong className="font-normal text-forest-deep">{a.author}</strong>
              <br />
              <span className="text-2xs text-faint">
                {tr("Publié le", "تاريخ النشر")} {formatDate(a.date, locale)}
              </span>
            </p>
            <ButtonLink href={localePath(locale, "/journal")} variant="outline">
              {tr("Tous les articles", "جميع المقالات")}
            </ButtonLink>
          </div>
        </div>
      </article>

      {/* Produits liés */}
      {related.length > 0 && <section className="border-t border-forest/10 bg-cream/40 py-[var(--spacing-section)]">
        <div className="shell">
          <p className="eyebrow">{tr("Pour mettre en pratique", "اختيارات من المتجر")}</p>
          <h2 className="mt-3 text-d4">{tr("Parfums du catalogue", "عطور من المجموعة")}</h2>
          <ProductRail products={related.slice(0, 8)} className="mt-10" />
          <Link href={localePath(locale, a.slug.includes("mixte") ? "/collections/unisexe" : "/boutique")} className="mt-5 inline-block text-sm text-gold-dark underline underline-offset-4">{tr("Voir la collection", "تصفح المجموعة")}</Link>
        </div>
      </section>}

      {/* Articles suivants */}
      <section className="section bg-ivory">
        <div className="shell">
          <p className="eyebrow">{tr("Poursuivre la lecture", "تابع القراءة")}</p>
          <h2 className="mt-3 text-d4">{tr("Dans le même journal", "مقالات أخرى من المجلة")}</h2>

          <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <article className="group">
                  <Link href={localePath(locale, `/journal/${o.slug}`)} className="block overflow-hidden bg-cream">
                    <Image
                      src={o.cover}
                      alt={o.title}
                      width={600}
                      height={450}
                      sizes="(max-width: 768px) 90vw, 30vw"
                      className="ratio-wide w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-expo)] group-hover:scale-[1.06]"
                    />
                  </Link>
                  <p className="mt-4 text-2xs uppercase tracking-[0.16em] text-gold-dark">
                    {articleCategory(o.category, locale)} · {o.readTime} {tr("min", "دقائق")}
                  </p>
                  <h3 className="mt-2 font-display text-[1.35rem] font-light leading-snug">
                    <Link href={localePath(locale, `/journal/${o.slug}`)} className="link-underline">
                      {o.title}
                    </Link>
                  </h3>
                </article>
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <ButtonLink
              href={localePath(locale, "/journal")}
              variant="outline"
              icon={<IconArrowRight width={15} height={15} />}
            >
              {tr("Retour au journal", "العودة إلى المجلة")}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
