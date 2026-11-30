import { CONTACT } from "@/lib/nav";
import type { Locale } from "@/lib/locale";

/** Compact redirect to the official listing; no ratings or testimonials are copied. */
export function GoogleReviews({ locale }: { locale: Locale }) {
  return <section aria-labelledby="google-reviews-title" className="border-y border-forest/10 bg-ivory py-9 sm:py-11"><div className="shell flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center"><div><p className="eyebrow">Google</p><h2 id="google-reviews-title" className="mt-2 text-d4">{locale === "ar" ? "آراءنا على Google" : "Nos avis Google"}</h2><p className="mt-2 max-w-xl text-sm text-muted">{locale === "ar" ? "اطلع على آراء الزبائن في صفحة Achraf Parfum الرسمية." : "Consultez les avis existants sur la fiche officielle Achraf Parfum."}</p></div><a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 w-full items-center justify-center bg-forest px-5 text-xs font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-forest-soft sm:w-auto">{locale === "ar" ? "شاهدوا آراءنا على Google" : "Voir nos avis Google"}</a></div></section>;
}
