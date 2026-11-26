import type { Metadata } from "next";
import { CONTACT } from "@/lib/nav";
import { ButtonLink } from "@/components/ui/Button";
import { IconWhatsapp } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";

export const metadata: Metadata = { title: "Promotions", description: "Les offres confirmées d’Achraf Parfum seront publiées sur cette page.", robots: { index: false, follow: true } };
export default function PromotionsPage() { return <><div className="shell pt-8"><Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Promotions" }]} /></div><section className="shell py-20 text-center sm:py-28"><p className="eyebrow">Offres</p><h1 className="mx-auto mt-4 max-w-2xl text-d2">Aucune promotion confirmée actuellement</h1><p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">Nous affichons uniquement les offres réellement disponibles. Contactez-nous pour connaître les nouveautés du moment.</p><div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><ButtonLink href="/boutique" size="lg">Voir la boutique</ButtonLink><ButtonLink href={CONTACT.whatsapp} variant="outline" size="lg" iconLeft={<IconWhatsapp width={18} height={18} />}>Demander sur WhatsApp</ButtonLink></div></section></>; }
