"use client";

import Link from "next/link";
import { useEffect } from "react";
import {
  IconArrowRight,
  IconBag,
  IconInstagram,
  IconPin,
  IconStar,
  IconWhatsapp,
} from "@/components/ui/Icons";

type ConnectEvent =
  | "nfc_landing_view"
  | "google_review_click"
  | "instagram_click"
  | "shop_click"
  | "whatsapp_click"
  | "directions_click";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const consentStorageKey = "achraf_analytics_consent_v1";
const gaScriptId = "achraf-ga4-script";

function hasAnalyticsConsent() {
  try {
    return window.localStorage.getItem(consentStorageKey) === "accepted";
  } catch {
    return false;
  }
}

function track(event: ConnectEvent) {
  if (!measurementId || !hasAnalyticsConsent() || !document.getElementById(gaScriptId)) return false;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (!gtag) return false;
  gtag("event", event, { send_to: measurementId });
  return true;
}

export function ConnectPrivacyButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("achraf:analytics-preferences"))}
      className="mt-5 text-xs text-cream/50 underline underline-offset-4 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      Choix de confidentialité
    </button>
  );
}

export function ConnectLinks({
  reviewUrl,
  instagramUrl,
  shopUrl,
  whatsappUrl,
  directionsUrl,
}: {
  reviewUrl: string;
  instagramUrl: string;
  shopUrl: string;
  whatsappUrl: string;
  directionsUrl: string;
}) {
  useEffect(() => {
    let sent = false;
    const sendLandingView = () => {
      if (!sent && track("nfc_landing_view")) sent = true;
    };
    sendLandingView();
    // Le script GA4 est ajouté par AnalyticsConsent après l'accord. L'observer
    // couvre une acceptation faite sans quitter cette page, sans modifier GA4.
    const observer = new MutationObserver(sendLandingView);
    observer.observe(document.head, { childList: true });
    return () => observer.disconnect();
  }, []);

  const commonClass = "group flex min-h-[4.25rem] w-full items-center gap-4 border px-5 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold sm:min-h-[4.5rem]";
  const secondaryClass = `${commonClass} border-cream/20 bg-cream/[0.04] text-cream hover:border-gold/70 hover:bg-cream/[0.09]`;
  const iconClass = "size-5 shrink-0";
  const arrow = <IconArrowRight width={18} height={18} className="ml-auto shrink-0 opacity-60 transition-transform group-hover:translate-x-1 group-hover:opacity-100" />;

  return (
    <nav aria-label="Retrouver Achraf Parfum" className="mt-10 space-y-3 sm:mt-11">
      <a href={reviewUrl} target="_blank" rel="noopener noreferrer" onClick={() => track("google_review_click")} className={`${commonClass} border-gold bg-gold text-forest-deep hover:bg-gold-light`}>
        <IconStar filled className={iconClass} />
        <span className="flex-1 text-sm font-semibold tracking-[0.02em]">Donner votre avis sur Google</span>
        {arrow}
      </a>
      <a href={instagramUrl} target="_blank" rel="noopener noreferrer" onClick={() => track("instagram_click")} className={secondaryClass}>
        <IconInstagram className={iconClass} />
        <span className="flex-1 text-sm font-medium tracking-[0.02em]">Suivez-nous sur Instagram</span>
        {arrow}
      </a>
      <Link href={shopUrl} prefetch={false} onClick={() => track("shop_click")} className={secondaryClass}>
        <IconBag className={iconClass} />
        <span className="flex-1 text-sm font-medium tracking-[0.02em]">Découvrir nos parfums</span>
        {arrow}
      </Link>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click")} className={secondaryClass}>
        <IconWhatsapp className={iconClass} />
        <span className="flex-1 text-sm font-medium tracking-[0.02em]">Commander sur WhatsApp</span>
        {arrow}
      </a>
      <a href={directionsUrl} target="_blank" rel="noopener noreferrer" onClick={() => track("directions_click")} className={secondaryClass}>
        <IconPin className={iconClass} />
        <span className="flex-1 text-sm font-medium tracking-[0.02em]">Itinéraire vers notre boutique</span>
        {arrow}
      </a>
    </nav>
  );
}
