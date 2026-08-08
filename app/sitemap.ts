import type { MetadataRoute } from "next";
import { collections, designers, houses } from "@/lib/catalog";
import { getPublicCatalog } from "@/lib/public-catalog";
import { articles } from "@/lib/data/journal";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo";

type ChangeFrequency = MetadataRoute.Sitemap[number]["changeFrequency"];

function localizedEntries(
  path: string,
  priority: number,
  changeFrequency: ChangeFrequency,
  lastModified: Date,
): MetadataRoute.Sitemap {
  return (["fr", "ar"] as const).map((locale) => ({
    url: localizedPageUrl(locale, path),
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages: localizedAlternates(path) },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const { products } = await getPublicCatalog();

  const statics: [string, number, ChangeFrequency][] = [
    ["", 1, "daily"],
    ["/boutique", 0.95, "daily"],
    ["/maisons", 0.8, "monthly"],
    ["/collections", 0.8, "monthly"],
    ["/nouveautes", 0.9, "weekly"],
    ["/promotions", 0.9, "daily"],
    ["/bientot-disponible", 0.7, "weekly"],
    ["/coffrets", 0.8, "monthly"],
    ["/ibraq", 0.9, "weekly"],
    ["/journal", 0.7, "weekly"],
    ["/quiz", 0.7, "monthly"],
    ["/a-propos", 0.6, "yearly"],
    ["/contact", 0.6, "yearly"],
    ["/faq", 0.6, "monthly"],
  ];

  return [
    ...statics.flatMap(([path, priority, changeFrequency]) =>
      localizedEntries(path || "/", priority, changeFrequency, now),
    ),
    ...products.flatMap((p) =>
      localizedEntries(`/parfum/${p.slug}`, p.isBestSeller ? 0.9 : 0.75, "weekly", now),
    ),
    ...houses.flatMap((h) =>
      localizedEntries(`/maisons/${h.slug}`, 0.8, "monthly", now),
    ),
    ...designers.flatMap((d) =>
      localizedEntries(`/inspirations/${d.slug}`, 0.8, "weekly", now),
    ),
    ...collections.flatMap((c) =>
      localizedEntries(`/collections/${c.slug}`, 0.8, "weekly", now),
    ),
    ...articles.flatMap((a) =>
      localizedEntries(`/journal/${a.slug}`, 0.6, "yearly", new Date(a.date)),
    ),
  ];
}
