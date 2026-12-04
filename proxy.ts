import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import type { Database } from "@/lib/supabase/database.types";
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env";
import { CATALOG_PAGE_SIZE, hasCatalogFilters, parseCatalogPage } from "@/lib/catalog-pagination";
import { BRAND_ORDER } from "@/lib/brand-order";

const LOCALES = ["fr", "ar"] as const;
const DEFAULT_LOCALE = "fr" as const;
const LOCALE_COOKIE = "achraf_locale";
// Slugs des anciennes pages éditoriales et slugs des marques encore présentes
// dans le catalogue public. Riviera de Milán n'a plus de marque ni de produits.
const LEGACY_HOUSE_BRANDS: Record<string, string> = {
  riiffs: "riiffs-perfumes",
  nusuk: "sunuk",
  asrar: "maison-asrar",
};

const stripLocale = (pathname: string) => {
  const match = pathname.match(/^\/(fr|ar)(\/.*|$)/);
  return match ? match[2] || "/" : pathname;
};

/**
 * Un fichier servi depuis `public/` — image, police, icône…
 * Ces URL ne doivent jamais être préfixées par la locale, sans quoi
 * `/img/...` part en 307 vers `/fr/img/...` et tous les visuels cassent.
 * Aucun slug de route ne contient de point : le test est sûr.
 */
const isPublicAsset = (pathname: string) => pathname.includes(".");
const isMetadataAsset = (pathname: string) =>
  pathname === "/icon" || pathname === "/opengraph-image";

function publicNotFound(request: NextRequest, locale: string) {
  const notFoundUrl = request.nextUrl.clone();
  notFoundUrl.pathname = "/_not-found";
  notFoundUrl.search = "";
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-achraf-locale", locale);
  requestHeaders.set("x-achraf-pathname", request.nextUrl.pathname);
  return NextResponse.rewrite(notFoundUrl, {
    status: 404,
    request: { headers: requestHeaders },
  });
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname.startsWith("/_next") || isPublicAsset(pathname) || isMetadataAsset(pathname)) {
    return NextResponse.next();
  }

  // Page utilitaire des cartes NFC : URL courte, sans préfixe de langue.
  if (pathname === "/connect") {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-achraf-connect", "1");
    return NextResponse.next({ request: { headers: requestHeaders } });
  }
  if (/^\/(?:fr|ar)\/connect\/?$/.test(pathname)) {
    const destination = request.nextUrl.clone();
    destination.pathname = "/connect";
    destination.search = "";
    return NextResponse.redirect(destination, 301);
  }

  // L'ancienne page éditoriale IBRAQ n'existe plus. Rediriger avant la
  // réécriture de locale évite un passage par /maisons/[slug].
  const legacyIbraq = pathname.match(/^\/(fr|ar)\/maisons\/ibraq\/?$/);
  if (legacyIbraq) {
    const destination = request.nextUrl.clone();
    destination.pathname = `/${legacyIbraq[1]}/ibraq`;
    return NextResponse.redirect(destination, 301);
  }

  // Les alias historiques restent valides. Les slugs actuels sont résolus
  // par la page de marque à partir du catalogue public.
  const houseMatch = pathname.match(/^\/(fr|ar)\/maisons\/([^/]+)\/?$/);
  const brandSlug = houseMatch ? LEGACY_HOUSE_BRANDS[houseMatch[2]] : undefined;
  if (houseMatch && brandSlug) {
    const destination = request.nextUrl.clone();
    destination.pathname = `/${houseMatch[1]}/boutique`;
    destination.searchParams.set("maison", brandSlug);
    return NextResponse.redirect(destination, 301);
  }

  if (houseMatch) {
    const [, locale, slug] = houseMatch;
    if (!/^[a-z0-9-]+$/.test(slug)) return publicNotFound(request, locale);
    // The CEO-approved brand directory includes empty collections; let the
    // page render its localized “bientôt disponible” state for those slugs.
    const isApprovedBrand = BRAND_ORDER.some((brand) => brand.slug === slug);
    if (!isApprovedBrand && !isSupabaseConfigured) return publicNotFound(request, locale);
    if (isApprovedBrand) {
      // Continue to the normal locale rewrite below; empty brands are valid.
    } else {

    const url = new URL("/rest/v1/products", supabaseUrl);
    url.searchParams.set("select", "id,brands!inner(id)");
    url.searchParams.set("brands.slug", `eq.${slug}`);
    url.searchParams.set("brands.is_active", "eq.true");
    url.searchParams.set("is_active", "eq.true");
    url.searchParams.set("availability", "neq.draft");
    url.searchParams.set("limit", "1");
    try {
      const result = await fetch(url, {
        headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
      });
      if (!result.ok) throw new Error("Brand unavailable");
      if (!(await result.json()).length) return publicNotFound(request, locale);
    } catch {
      return new NextResponse("Catalogue temporairement indisponible", {
        status: 503,
        headers: { "Retry-After": "60" },
      });
    }
    }
  }

  // Les filtres saisonniers ne sont pas alimentés par le catalogue public.
  // Ces anciennes URL, absentes du sitemap, ne doivent pas répondre 200
  // avec une redirection HTML différée.
  if (/^\/(?:fr|ar)\/collections\/(?:ete|hiver)\/?$/.test(pathname)) {
    const destination = request.nextUrl.clone();
    destination.pathname = pathname.startsWith("/ar/") ? "/ar/collections" : "/fr/collections";
    destination.search = "";
    return NextResponse.redirect(destination, 301);
  }

  // Une 404 déclenchée dans la page peut être streamée après les en-têtes HTTP
  // et répondre 200. Valider la pagination ici donne un vrai statut 404.
  const shopMatch = pathname.match(/^\/(fr|ar)\/boutique\/?$/);
  if (shopMatch && request.nextUrl.searchParams.has("page")) {
    const pageValues = request.nextUrl.searchParams.getAll("page");
    const page = pageValues.length === 1 ? parseCatalogPage(pageValues[0]) : null;
    if (page === null) return publicNotFound(request, shopMatch[1]);

    if (page > 1 && !hasCatalogFilters(Object.fromEntries(request.nextUrl.searchParams))) {
      if (!isSupabaseConfigured) return publicNotFound(request, shopMatch[1]);
      try {
        const countResponse = await fetch(
          `${supabaseUrl}/rest/v1/products?select=id&is_active=eq.true&availability=neq.draft&limit=1`,
          {
            method: "HEAD",
            headers: {
              apikey: supabaseAnonKey,
              Authorization: `Bearer ${supabaseAnonKey}`,
              Prefer: "count=exact",
            },
          },
        );
        const countValue = countResponse.headers.get("content-range")?.split("/")[1];
        const count = Number(countValue);
        if (!countResponse.ok || !countValue || !Number.isFinite(count)) throw new Error("Product count unavailable");
        if (page > Math.max(1, Math.ceil(count / CATALOG_PAGE_SIZE))) {
          return publicNotFound(request, shopMatch[1]);
        }
      } catch {
        return new NextResponse("Catalogue temporairement indisponible", {
          status: 503,
          headers: { "Retry-After": "60" },
        });
      }
    }
  }

  const localizedAdmin = pathname.match(/^\/(?:fr|ar)(\/admin(?:\/.*)?$)/);
  if (localizedAdmin) {
    const canonicalAdminUrl = request.nextUrl.clone();
    canonicalAdminUrl.pathname = localizedAdmin[1];
    return NextResponse.redirect(canonicalAdminUrl);
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-achraf-admin", "1");

    let response = NextResponse.next({ request: { headers: requestHeaders } });

    if (isSupabaseConfigured) {
      const supabase = createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
        cookies: {
          getAll: () => request.cookies.getAll(),
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request: { headers: requestHeaders } });
            cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          },
        },
      });

      await supabase.auth.getUser();
    }

    return response;
  }

  const localeMatch = pathname.match(/^\/(fr|ar)(?:\/|$)/);
  if (localeMatch) {
    const locale = localeMatch[1] as (typeof LOCALES)[number];
    const dest = new URL(request.url);
    dest.pathname = stripLocale(pathname);
    dest.search = search;

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-achraf-locale", locale);
    requestHeaders.set("x-achraf-pathname", pathname);

    const response = NextResponse.rewrite(dest, {
      request: {
        headers: requestHeaders,
      },
    });
    response.cookies.set(LOCALE_COOKIE, locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = LOCALES.find((candidate) => candidate === cookieLocale) ?? DEFAULT_LOCALE;
  const url = new URL(request.url);
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  url.search = search;

  const response = NextResponse.redirect(url);
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

export const config = {
  matcher: [
    // Tout sauf les routes internes et les fichiers de `public/` (avec extension).
    "/((?!api|_next/static|_next/image|_next/data|.*\\..*).*)",
  ],
};
