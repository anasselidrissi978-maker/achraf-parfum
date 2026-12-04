import type { Metadata } from "next";
import { pageLocale } from "@/lib/server-locale";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await pageLocale();
  return {
    title: locale === "ar" ? "متجر عطور في أولفا، الدار البيضاء" : "Parfumerie à Oulfa, Casablanca",
    description: locale === "ar"
      ? "زوروا متجر أشرف بارفان في 19/3 Lotissement Essafa، أولفا، الدار البيضاء. اكتشفوا عطور IBRAQ وGISSAH وMaison Asrar وتواصلوا معنا للحصول على نصيحة."
      : "Visitez Achraf Parfum au 19/3 Lotissement Essafa, Oulfa, Casablanca. Découvrez IBRAQ, GISSAH et Maison Asrar ou contactez la boutique pour un conseil parfum.",
    alternates: { canonical: localizedPageUrl(locale, "/contact"), languages: localizedAlternates("/contact") },
  };
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
