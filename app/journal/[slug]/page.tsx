import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicCatalog } from "@/lib/public-catalog";
import { articles, getArticle } from "@/lib/data/journal";
import { localePath } from "@/lib/locale";
import { SITE } from "@/lib/nav";
import { localizedPageUrl } from "@/lib/seo";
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
  const a = getArticle(slug);
  if (!a) return {};
  const locale = await pageLocale();
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: localizedPageUrl("fr", `/journal/${a.slug}`), languages: { fr: localizedPageUrl("fr", `/journal/${a.slug}`) } },
    ...(locale === "ar" ? { robots: { index: false, follow: true } } : {}),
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
  const a = getArticle(slug);
  if (!a) notFound();

  const { products } = await getPublicCatalog();
  const related = a.slug.includes("mixte") ? products.filter((product) => product.gender === "mixte") : products;
  const others = articles.filter((x) => x.slug !== slug).sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category)).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [{
    "@type": "BlogPosting",
    headline: a.title,
    description: a.excerpt,
    image: `${SITE.url}${a.cover}`,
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
        { "@type": "ListItem", position: 1, name: "Accueil", item: localizedPageUrl(locale, "/") },
        { "@type": "ListItem", position: 2, name: "Journal", item: localizedPageUrl(locale, "/journal") },
        { "@type": "ListItem", position: 3, name: a.title, item: localizedPageUrl(locale, `/journal/${a.slug}`) },
      ],
    }],
  };

  return (
    <>
      {locale === "ar" && <p className="shell pt-5 text-sm text-muted" lang="ar">هذا المقال متوفر حالياً باللغة الفرنسية.</p>}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* En-tête */}
      <header className="shell pb-10 pt-8">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Journal", href: "/journal" },
            { label: a.category },
          ]}
        />

        <Reveal className="mx-auto mt-12 max-w-3xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-2xs uppercase tracking-[0.18em]">
            <span className="text-gold-dark">{a.category}</span>
            <span className="size-1 rotate-45 bg-gold" />
            <span className="text-muted">{formatDate(a.date)}</span>
            <span className="size-1 rotate-45 bg-gold" />
            <span className="text-muted">{a.readTime} min de lecture</span>
          </div>

          <h1 className="mt-7 text-d2">{a.title}</h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            {a.excerpt}
          </p>

          <p className="mt-7 text-2xs uppercase tracking-[0.16em] text-faint">
            Par {a.author}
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
                  <blockquote className="my-12 border-l-2 border-gold pl-7">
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

          <div className="mt-16 flex justify-center">
            <Crown className="h-4" />
          </div>

          <RuleGold className="mt-10" />

          {/* Signature */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm text-muted">
              Écrit par <strong className="font-normal text-forest-deep">{a.author}</strong>
              <br />
              <span className="text-2xs text-faint">
                Publié le {formatDate(a.date)}
              </span>
            </p>
            <ButtonLink href={localePath(locale, "/journal")} variant="outline">
              Tous les articles
            </ButtonLink>
          </div>
        </div>
      </article>

      {/* Produits liés */}
      {related.length > 0 && <section className="border-t border-forest/10 bg-cream/40 py-[var(--spacing-section)]">
        <div className="shell">
          <p className="eyebrow">Pour mettre en pratique</p>
          <h2 className="mt-3 text-d4">Parfums du catalogue</h2>
          <ProductRail products={related.slice(0, 8)} className="mt-10" />
          <Link href={localePath(locale, a.slug.includes("mixte") ? "/collections/unisexe" : "/boutique")} className="mt-5 inline-block text-sm text-gold-dark underline underline-offset-4">Voir la collection</Link>
        </div>
      </section>}

      {/* Articles suivants */}
      <section className="section bg-ivory">
        <div className="shell">
          <p className="eyebrow">Poursuivre la lecture</p>
          <h2 className="mt-3 text-d4">Dans le même journal</h2>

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
                    {o.category} · {o.readTime} min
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
              Retour au journal
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
