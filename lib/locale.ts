export type Locale = "fr" | "ar";

export const LOCALES: Locale[] = ["fr", "ar"];
export const DEFAULT_LOCALE: Locale = "fr";
export const LOCALE_COOKIE = "achraf_locale";

export const localeLabels: Record<Locale, string> = {
  fr: "FR",
  ar: "العربية",
};

export const localeDirection: Record<Locale, "ltr" | "rtl"> = {
  fr: "ltr",
  ar: "rtl",
};

export type LocalizedText = {
  fr: string;
  ar: string;
};

export const translate = (text: LocalizedText, locale: Locale) => text[locale];

export const stripLocaleFromPath = (pathname: string) => {
  const match = pathname.match(/^\/(fr|ar)(\/.*|$)/);
  if (!match) return pathname || "/";
  return match[2] || "/";
};

export const getLocaleFromPathname = (pathname: string): Locale => {
  const match = pathname.match(/^\/(fr|ar)(?:\/|$)/);
  if (match && LOCALES.includes(match[1] as Locale)) {
    return match[1] as Locale;
  }
  return DEFAULT_LOCALE;
};

export const localePath = (locale: Locale, pathname: string) => {
  const path = stripLocaleFromPath(pathname);
  return `/${locale}${path === "/" ? "" : path}`;
};

export const getLocaleFromHeader = (
  headers: { get(name: string): string | null } | Headers,
): Locale | undefined => {
  const header = headers.get("x-achraf-locale");
  if (header && LOCALES.includes(header as Locale)) {
    return header as Locale;
  }
  return undefined;
};

export const getLocaleFromCookie = (cookie?: string): Locale | undefined => {
  if (cookie && LOCALES.includes(cookie as Locale)) {
    return cookie as Locale;
  }
  return undefined;
};

export const getPreferredLocale = (headers: Headers, cookie?: string): Locale => {
  return getLocaleFromHeader(headers) ?? getLocaleFromCookie(cookie) ?? DEFAULT_LOCALE;
};
