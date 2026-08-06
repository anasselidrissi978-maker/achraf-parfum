import type { MetadataRoute } from "next";
import { SITE } from "@/lib/nav";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/api",
          "/commande",
          "/panier",
          "/compte",
          "/favoris",
          "/comparateur",
          "/fr/commande",
          "/fr/panier",
          "/fr/compte",
          "/fr/favoris",
          "/fr/comparateur",
          "/ar/commande",
          "/ar/panier",
          "/ar/compte",
          "/ar/favoris",
          "/ar/comparateur",
        ],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
