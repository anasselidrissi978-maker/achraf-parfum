import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import type { Database } from "@/lib/supabase/database.types";
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env";

const LOCALES = ["fr", "ar"] as const;
const DEFAULT_LOCALE = "fr" as const;
const LOCALE_COOKIE = "achraf_locale";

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

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname.startsWith("/_next") || isPublicAsset(pathname) || isMetadataAsset(pathname)) {
    return NextResponse.next();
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
