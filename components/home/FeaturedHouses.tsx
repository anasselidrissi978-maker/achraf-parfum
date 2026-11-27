import Link from "next/link";
import type { PublicBrand } from "@/lib/public-catalog";
import { brandPath } from "@/lib/brand-path";
import { localePath, type Locale } from "@/lib/locale";

// Marques mises en avant sur l'accueil, par slug réel du catalogue Supabase.
const FEATURED_BRAND_SLUGS = ["maison-asrar", "gissah", "riiffs-perfumes", "ibraq"] as const;

const GRID_COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

export function FeaturedHouses({ locale, brands }: { locale: Locale; brands: PublicBrand[] }) {
  const entries = FEATURED_BRAND_SLUGS
    .map((slug) => brands.find((brand) => brand.slug === slug))
    .filter((brand): brand is PublicBrand => brand !== undefined && brand.count > 0);

  if (entries.length === 0) return null;

  return (
    <section className="border-b border-forest/10 bg-[#eadac1]" aria-labelledby="featured-houses-title">
      <h2 id="featured-houses-title" className="sr-only">{locale === "ar" ? "دور العطور المختارة" : "Maisons sélectionnées"}</h2>
      <ul className={`shell-wide grid ${GRID_COLS[entries.length] ?? "grid-cols-4"} divide-x divide-forest/10 rtl:divide-x-reverse`}>
        {entries.map((brand) => (
          <li key={brand.slug}>
            <Link
              href={localePath(locale, brandPath(brand.slug))}
              aria-label={`${brand.name}, ${brand.count} ${locale === "ar" ? "عطر" : brand.count > 1 ? "parfums" : "parfum"}`}
              className="group flex min-h-20 items-center justify-center px-2 py-4 text-center transition-colors duration-500 hover:bg-ivory/65 sm:min-h-24 sm:px-4"
            >
              <span className="font-display text-[clamp(0.95rem,3.8vw,1.8rem)] font-medium leading-none tracking-[0.02em] text-forest-deep transition-colors group-hover:text-gold-dark">{brand.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
