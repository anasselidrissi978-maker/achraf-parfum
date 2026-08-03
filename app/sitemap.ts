import type { MetadataRoute } from "next";
import { collections, designers, houses, products } from "@/lib/catalog";
import { articles } from "@/lib/data/journal";
import { SITE } from "@/lib/nav";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const statics: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "daily"],
    ["/boutique", 0.95, "daily"],
    ["/maisons", 0.8, "monthly"],
    ["/inspirations", 0.85, "weekly"],
    ["/collections", 0.8, "monthly"],
    ["/nouveautes", 0.9, "weekly"],
    ["/promotions", 0.9, "daily"],
    ["/bientot-disponible", 0.7, "weekly"],
    ["/coffrets", 0.8, "monthly"],
    ["/journal", 0.7, "weekly"],
    ["/quiz", 0.7, "monthly"],
    ["/a-propos", 0.6, "yearly"],
    ["/contact", 0.6, "yearly"],
    ["/faq", 0.6, "monthly"],
    ["/comparateur", 0.4, "monthly"],
    ["/favoris", 0.3, "monthly"],
    ["/mentions-legales", 0.2, "yearly"],
  ];

  return [
    ...statics.map(([path, priority, changeFrequency]) => ({
      url: `${SITE.url}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
    })),
    ...products.map((p) => ({
      url: `${SITE.url}/parfum/${p.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p.isBestSeller ? 0.9 : 0.75,
    })),
    ...houses.map((h) => ({
      url: `${SITE.url}/maisons/${h.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...designers.map((d) => ({
      url: `${SITE.url}/inspirations/${d.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...collections.map((c) => ({
      url: `${SITE.url}/collections/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...articles.map((a) => ({
      url: `${SITE.url}/journal/${a.slug}`,
      lastModified: new Date(a.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
