import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { headers, cookies } from "next/headers";
import { cormorant, inter } from "@/lib/fonts";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { RouteOverlayReset } from "@/components/layout/RouteOverlayReset";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CompareBar } from "@/components/product/CompareBar";
import { QuickView } from "@/components/product/QuickView";
import { Toaster } from "@/components/ui/Toaster";
import { CatalogProvider } from "@/components/catalog/CatalogProvider";
import { AnalyticsConsent } from "@/components/analytics/AnalyticsConsent";
import { CONTACT, SITE } from "@/lib/nav";
import {
  getPreferredLocale,
  localeDirection,
  LOCALE_COOKIE,
  stripLocaleFromPath,
} from "@/lib/locale";
import {
  HERO_SHARE_IMAGE,
  localizedAlternates,
  localizedPageUrl,
  SEO_DESCRIPTION,
  SEO_DESCRIPTION_AR,
  SEO_TITLE,
  SEO_TITLE_AR,
} from "@/lib/seo";
import { translations } from "@/lib/translation";
import { getPublicCatalog } from "@/lib/public-catalog";
import { getPublicDeliveryTerms } from "@/lib/delivery-terms";
import { consentBootstrap } from "@/lib/ga4";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const headerStore = await headers();
  const locale = getPreferredLocale(headerStore);
  const localizedPath = headerStore.get("x-achraf-pathname") ?? `/${locale}`;
  const routePath = stripLocaleFromPath(localizedPath);
  const canonical = localizedPageUrl(locale, routePath);
  const title = locale === "ar" ? SEO_TITLE_AR : SEO_TITLE;
  const description = locale === "ar" ? SEO_DESCRIPTION_AR : SEO_DESCRIPTION;

  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: title,
      template: `%s | ${SITE.name}`,
    },
    description,
    applicationName: SITE.name,
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    publisher: SITE.name,
    keywords: [
      "parfum Maroc",
      "parfums de luxe Maroc",
      "parfum Casablanca",
      "parfum homme",
      "parfum femme",
      "parfum multimarque Maroc",
      "parfum mixte",
      "IBRAQ Maroc",
    ],
    alternates: {
      canonical,
      languages: localizedAlternates(routePath),
    },
    openGraph: {
      type: "website",
      url: canonical,
      locale: locale === "ar" ? "ar_MA" : "fr_MA",
      alternateLocale: locale === "ar" ? ["fr_MA"] : ["ar_MA"],
      siteName: SITE.name,
      title,
      description,
      images: [
        {
          url: HERO_SHARE_IMAGE,
          width: 1200,
          height: 630,
          alt: "Achraf Parfum, parfumerie multimarque à Casablanca",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [HERO_SHARE_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b241c",
  colorScheme: "light",
};

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      description: SEO_DESCRIPTION,
      url: SITE.url,
      logo: `${SITE.url}/brand/achraf-parfum-light.svg`,
      image: `${SITE.url}${HERO_SHARE_IMAGE}`,
      telephone: CONTACT.phone,
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: CONTACT.addressLines[0] + ", " + CONTACT.district,
        addressLocality: CONTACT.city,
        postalCode: CONTACT.postalCode,
        addressCountry: "MA",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: CONTACT.phone,
        contactType: "customer service",
        areaServed: "MA",
        availableLanguage: ["French", "Arabic"],
      },
      sameAs: [CONTACT.instagram, CONTACT.tiktok, CONTACT.facebook].filter(Boolean),
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        merchantReturnLink: SITE.url + "/fr/politiques/retours",
      },
    },
    {
      "@type": "Store",
      "@id": SITE.url + "/#store",
      name: SITE.name,
      url: SITE.url,
      telephone: CONTACT.phone,
      hasMap: CONTACT.mapsUrl,
      parentOrganization: { "@id": SITE.url + "/#organization" },
      address: {
        "@type": "PostalAddress",
        streetAddress: CONTACT.addressLines[0] + ", " + CONTACT.district,
        addressLocality: CONTACT.city,
        postalCode: CONTACT.postalCode,
        addressCountry: "MA",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SEO_DESCRIPTION,
      inLanguage: ["fr-MA", "ar-MA"],
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const headerStore = await headers();
  const isAdmin = headerStore.get("x-achraf-admin") === "1";
  const isConnect = headerStore.get("x-achraf-connect") === "1";
  const locale = isAdmin || isConnect
    ? "fr"
    : getPreferredLocale(headerStore, cookieStore.get(LOCALE_COOKIE)?.value);
  const [catalog, deliveryTerms] = isAdmin || isConnect
    ? [null, null]
    : await Promise.all([getPublicCatalog(), getPublicDeliveryTerms()]);

  return (
    <html
      lang={locale}
      dir={localeDirection[locale]}
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      {!isAdmin && (
        <Script id="achraf-ga4-consent-default" strategy="beforeInteractive">
          {consentBootstrap}
        </Script>
      )}
      <body>
        {isAdmin ? (
          children
        ) : isConnect ? (
          <>
            {children}
            <AnalyticsConsent />
          </>
        ) : (
          <CatalogProvider catalog={catalog!} deliveryTerms={deliveryTerms}>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
            />
            <a
              href="#contenu"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-200 focus:bg-forest focus:px-5 focus:py-3 focus:text-2xs focus:uppercase focus:tracking-[0.18em] focus:text-cream"
            >
              {translations.header.skipToContent[locale]}
            </a>

            <SmoothScroll />
            <RouteOverlayReset />
            <Header />
            <MobileNav />

            <main id="contenu">{children}</main>

            <Footer />

                   <CartDrawer />
            <SearchOverlay products={catalog?.products ?? []} />
            <QuickView />
            <CompareBar />
            <Toaster />
            <AnalyticsConsent />
          </CatalogProvider>
        )}
      </body>
    </html>
  );
}
