import type { Metadata } from "next";
import { Logo } from "@/components/ui/Logo";
import { CONTACT, SITE } from "@/lib/nav";
import { ConnectLinks, ConnectPrivacyButton } from "./ConnectLinks";

const connectUrl = `${SITE.url}/connect`;
const reviewUrl = "https://g.page/r/Cf2uKzKFmGiMEAE/review";
// Place ID extrait de la redirection du lien d'avis Google fourni par le client.
const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=Achraf+Parfum&destination_place_id=ChIJD8be9YYtpg0R_a4rMoWYaIw";

export const metadata: Metadata = {
  title: { absolute: "Achraf Parfum — Restons connectés" },
  description: "Retrouvez Achraf Parfum sur Google, Instagram, notre boutique et WhatsApp.",
  alternates: { canonical: connectUrl },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function ConnectPage() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-forest-deep px-5 py-10 text-cream sm:px-8 sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(199,167,96,0.13),transparent_48%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gold/70" />

      <div className="relative w-full max-w-[36rem] sm:border sm:border-gold/20 sm:bg-forest/25 sm:px-12 sm:py-12 sm:shadow-[0_30px_100px_rgba(0,0,0,0.18)]">
        <header className="flex flex-col items-center text-center">
          <Logo href={null} className="text-[1.05rem] text-cream sm:text-[1.18rem]" markClassName="text-gold-light" plateClassName="fill-forest-deep" />
          <div aria-hidden="true" className="mt-9 flex items-center gap-3 text-gold/65">
            <span className="h-px w-10 bg-current" />
            <span className="size-1 rotate-45 bg-current" />
            <span className="h-px w-10 bg-current" />
          </div>
          <p className="mt-8 text-[0.65rem] font-medium uppercase tracking-[0.3em] text-gold-light">Votre maison de parfum</p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,10vw,4.2rem)] font-light leading-[0.95] tracking-[-0.02em] text-ivory">
            Restons <span className="italic text-gold-light">connectés</span>
          </h1>
          <p className="mt-5 max-w-sm text-sm leading-6 text-cream/65">
            Un avis, une découverte, un conseil&nbsp;: choisissez votre prochaine rencontre avec Achraf Parfum.
          </p>
        </header>

        <ConnectLinks
          reviewUrl={reviewUrl}
          instagramUrl={CONTACT.instagram}
          shopUrl="/fr/boutique"
          whatsappUrl={CONTACT.whatsapp}
          directionsUrl={directionsUrl}
        />

        <footer className="mt-10 border-t border-gold/20 pt-7 text-center">
          <p className="text-[0.65rem] uppercase tracking-[0.23em] text-gold-light/80">Casablanca · Oulfa</p>
          <ConnectPrivacyButton />
        </footer>
      </div>
    </main>
  );
}
