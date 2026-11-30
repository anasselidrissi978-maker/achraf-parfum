import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { policies, getPolicy } from "@/lib/data/policies";
import { localePath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { pageLocale } from "@/lib/server-locale";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/misc";

export function generateStaticParams() { return policies.map((policy) => ({ slug: policy.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) return {};
  const locale = await pageLocale();
  return { title: locale === "ar" ? policy.titleAr : policy.title, description: locale === "ar" ? policy.introAr : policy.intro, robots: { index: false, follow: true } };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) notFound();
  const locale = await pageLocale();
  const ar = locale === "ar";
  return <><div className="shell pt-8"><Breadcrumbs items={[{ label: ar ? "الرئيسية" : "Accueil", href: "/" }, { label: ar ? policy.titleAr : policy.title }]} /></div><main className="shell max-w-5xl py-12 sm:py-20"><p className="eyebrow">Achraf Parfum</p><h1 className="mt-3 text-d2">{ar ? policy.titleAr : policy.title}</h1><p className="mt-6 max-w-3xl text-base leading-8 text-muted">{ar ? policy.introAr : policy.intro}</p><div className="mt-10 grid gap-8 lg:grid-cols-[1fr_15rem]"><div className="space-y-8">{policy.sections.map((section) => <section key={section.heading} className="border-t border-forest/12 pt-6"><h2 className="text-d4">{ar ? section.headingAr : section.heading}</h2><p className="mt-3 text-sm leading-7 text-ink-soft">{ar ? section.bodyAr : section.body}</p></section>)}<section className="border-t border-forest/12 pt-6"><h2 className="text-d4">{ar ? "سؤال شائع" : "Question fréquente"}</h2><div className="mt-5"><Accordion items={policy.faq.map((item, index) => ({ id: `${slug}-${index}`, title: ar ? item.qAr : item.q, content: <p>{ar ? item.aAr : item.a}</p> }))} /></div></section></div><aside className="space-y-5 lg:sticky lg:top-28 lg:self-start"><div className="border border-forest/12 bg-forest-tint p-5"><h2 className="font-display text-xl">{ar ? "تحتاج مساعدة؟" : "Besoin d’aide ?"}</h2><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-sm text-forest underline underline-offset-4">WhatsApp</a></div><nav aria-label={ar ? "سياسات أخرى" : "Autres politiques"}><ul className="space-y-2">{policies.filter((other) => other.slug !== slug).map((other) => <li key={other.slug}><Link href={localePath(locale, `/politiques/${other.slug}`)} className="text-sm text-gold-dark underline underline-offset-4">{ar ? other.titleAr : other.title}</Link></li>)}</ul></nav><Link href={localePath(locale, "/journal")} className="inline-flex text-sm text-forest underline underline-offset-4">{ar ? "دليل العطور" : "Guides parfum"}</Link></aside></div></main></>;
}
