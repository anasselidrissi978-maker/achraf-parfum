import type { Metadata, Viewport } from "next";
import { cormorant, inter } from "@/lib/fonts";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CompareBar } from "@/components/product/CompareBar";
import { QuickView } from "@/components/product/QuickView";
import { Toaster } from "@/components/ui/Toaster";
import { CONTACT, SITE } from "@/lib/nav";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "parfum Maroc",
    "parfum Casablanca",
    "parfum oriental",
    "RiiFFS Maroc",
    "Nusuk",
    "extrait de parfum",
    "parfum homme",
    "parfum femme",
  ],
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0b241c",
  colorScheme: "light",
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  telephone: CONTACT.phone,
  email: CONTACT.email,
  priceRange: "199–599 MAD",
  address: {
    "@type": "PostalAddress",
    streetAddress: "12, rue Ibn Sina",
    addressLocality: "Casablanca",
    postalCode: "20250",
    addressCountry: "MA",
  },
  openingHours: "Mo-Sa 10:00-20:00",
  sameAs: [CONTACT.instagram, CONTACT.tiktok, CONTACT.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-200 focus:bg-forest focus:px-5 focus:py-3 focus:text-2xs focus:uppercase focus:tracking-[0.18em] focus:text-cream"
        >
          Aller au contenu
        </a>

        <SmoothScroll />
        <Header />
        <MobileNav />

        <main id="contenu">{children}</main>

        <Footer />

        <CartDrawer />
        <SearchOverlay />
        <QuickView />
        <CompareBar />
        <Toaster />
      </body>
    </html>
  );
}
