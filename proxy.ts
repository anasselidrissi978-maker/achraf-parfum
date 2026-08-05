import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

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

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname.startsWith("/_next") || isPublicAsset(pathname)) {
    return NextResponse.next();
  }

  const localeMatch = pathname.match(/^\/(fr|ar)(?:\/|$)/);
  if (localeMatch) {
    const locale = localeMatch[1] as (typeof LOCALES)[number];
    const dest = new URL(request.url);
    dest.pathname = stripLocale(pathname);
    dest.search = search;

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-achraf-locale", locale);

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
  const locale = LOCALES.includes(cookieLocale as any) ? (cookieLocale as typeof LOCALES[number]) : DEFAULT_LOCALE;
  const url = new URL(request.url);
  url.pathname = `/${locale}${pathname}`;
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
