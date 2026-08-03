import localFont from "next/font/local";

/**
 * Polices auto-hébergées (woff2, sous-ensemble latin).
 * Aucun appel à Google Fonts : meilleure LCP, aucune fuite de données,
 * et le site fonctionne même hors ligne.
 */

export const cormorant = localFont({
  variable: "--font-cormorant",
  display: "swap",
  preload: true,
  fallback: ["Cormorant Garamond", "Garamond", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
  src: [
    { path: "../public/fonts/cormorant-300.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/cormorant-300-italic.woff2", weight: "300", style: "italic" },
    { path: "../public/fonts/cormorant-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/cormorant-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../public/fonts/cormorant-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/cormorant-500-italic.woff2", weight: "500", style: "italic" },
    { path: "../public/fonts/cormorant-600.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/cormorant-600-italic.woff2", weight: "600", style: "italic" },
  ],
});

export const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  preload: true,
  fallback: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
  adjustFontFallback: "Arial",
  src: [
    {
      path: "../public/fonts/inter-var.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../public/fonts/inter-var-ext.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
});
