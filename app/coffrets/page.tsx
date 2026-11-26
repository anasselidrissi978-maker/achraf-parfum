import type { Metadata } from "next";
import { CONTACT } from "@/lib/nav";
import { ButtonLink } from "@/components/ui/Button";
import { IconWhatsapp } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/ui/misc";

export const metadata: Metadata = { title: "Coffrets", description: "Les coffrets Achraf Parfum disponibles seront publiés ici après confirmation.", robots: { index: false, follow: true } };
export default function CoffretsPage() { return <><div className="shell pt-8"><Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Coffrets" }]} /></div><section className="shell py-20 text-center sm:py-28"><p className="eyebrow">Coffrets</p><h1 className="mx-auto mt-4 max-w-2xl text-d2">Aucun coffret disponible actuellement</h1><p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">Nous publierons uniquement les coffrets réellement disponibles. Pour composer un cadeau personnalisé, contactez-nous directement.</p><div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><ButtonLink href="/boutique" size="lg">Voir les parfums</ButtonLink><ButtonLink href={CONTACT.whatsapp} variant="outline" size="lg" iconLeft={<IconWhatsapp width={18} height={18} />}>Nous écrire</ButtonLink></div></section></>; }
