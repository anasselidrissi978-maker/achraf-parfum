import Link from "next/link";
import { houses, productsByHouse } from "@/lib/catalog";
import { localePath, type Locale } from "@/lib/locale";
import { fold } from "@/lib/utils";

const requested = [
  { display: "Maison Asrar", aliases: ["Maison Asrar", "Asrar"] },
  { display: "Gissah", aliases: ["Gissah", "Gessah", "Qissa"] },
  { display: "Riff", aliases: ["Riff", "Riiffs", "RiiFFS"] },
  { display: "Ibraq", aliases: ["Ibraq", "IBRAQ"] },
] as const;

export function FeaturedHouses({ locale }: { locale: Locale }) {
  const entries = requested.map((item) => {
    const house = houses.find((candidate) => item.aliases.some((alias) => fold(alias) === fold(candidate.name)));
    const count = house ? productsByHouse(house.slug).length : 0;
    const href = house?.slug === "ibraq"
      ? "/ibraq"
      : house
        ? `/boutique?maison=${encodeURIComponent(house.slug)}`
        : `/boutique?q=${encodeURIComponent(item.display)}`;
    return { ...item, house, count, href };
  });

  return (
    <section className="border-b border-forest/10 bg-[#eadac1]" aria-labelledby="featured-houses-title">
      <h2 id="featured-houses-title" className="sr-only">{locale === "ar" ? "دور العطور المختارة" : "Maisons sélectionnées"}</h2>
      <ul className="shell-wide grid grid-cols-4 divide-x divide-forest/10 rtl:divide-x-reverse">
        {entries.map((entry) => (
          <li key={entry.display}>
            <Link href={localePath(locale, entry.href)} aria-label={`${entry.display}${entry.house ? `, ${entry.count} parfums` : ""}`} className="group flex min-h-20 items-center justify-center px-2 py-4 text-center transition-colors duration-500 hover:bg-ivory/65 sm:min-h-24 sm:px-4">
              <span className="font-display text-[clamp(0.95rem,3.8vw,1.8rem)] font-medium leading-none tracking-[0.02em] text-forest-deep transition-colors group-hover:text-gold-dark">{entry.display}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
