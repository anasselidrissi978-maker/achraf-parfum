import { CONTACT } from "@/lib/nav";
import type { Locale } from "@/lib/locale";

/** No rating or testimonial is shown until the official Google listing is connected. */
export function GoogleReviews({ locale }: { locale: Locale }) {
  return <section className="border-y border-forest/10 bg-ivory py-12 sm:py-16"><div className="shell flex flex-wrap items-center justify-between gap-5"><div><p className="eyebrow">Google</p><h2 className="mt-2 text-d4">{locale === "ar" ? "رأيكم يهمنا" : "Votre avis compte"}</h2><p className="mt-2 max-w-xl text-sm text-muted">{locale === "ar" ? "اطلع على صفحة متجرنا الرسمية على Google وشارك تجربتك." : "Consultez notre fiche Google officielle et partagez votre expérience."}</p></div><div className="flex flex-wrap gap-3"><a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center border border-forest/20 px-5 text-xs font-semibold uppercase tracking-[0.1em] text-forest hover:bg-forest hover:text-ivory">{locale === "ar" ? "عرض صفحة Google" : "Voir la fiche Google"}</a><a href={CONTACT.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center bg-forest px-5 text-xs font-semibold uppercase tracking-[0.1em] text-ivory hover:bg-forest-soft">{locale === "ar" ? "اكتب مراجعة" : "Laisser un avis"}</a></div></div></section>;
}
