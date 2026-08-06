import type { Metadata } from "next";
import { CONTACT } from "@/lib/nav";
import { ButtonLink } from "@/components/ui/Button";
import { IconWhatsapp } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";

export const metadata: Metadata = {
  title: "Mon compte",
  description: "Informations sur l’espace client Achraf Parfum.",
  robots: { index: false, follow: false },
};
export default function ComptePage() { return <><div className="shell pt-8"><Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Mon compte" }]} /></div><section className="shell py-20 text-center sm:py-28"><p className="eyebrow">Espace client</p><h1 className="mx-auto mt-4 max-w-2xl text-d2">Commandez sans créer de compte</h1><p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">L’espace client sera proposé lorsqu’il sera réellement connecté. Pour l’instant, votre commande reste simple : choisissez votre parfum puis confirmez vos coordonnées.</p><div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><ButtonLink href="/boutique" size="lg">Choisir un parfum</ButtonLink><ButtonLink href={CONTACT.whatsapp} variant="outline" size="lg" iconLeft={<IconWhatsapp width={18} height={18} />}>Commander sur WhatsApp</ButtonLink></div></section></>; }
