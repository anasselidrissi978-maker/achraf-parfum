import type { MetadataRoute } from "next";
import { SITE } from "@/lib/nav";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/commande", "/commande/confirmation", "/panier", "/compte"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
