"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { consentDenied, createGa4Controller } from "@/lib/ga4";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const storageKey = "achraf_analytics_consent_v1";
const scriptId = "achraf-ga4-script";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function clearAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((part) => part.trim().split("=")[0])
    .filter((name) => /^_ga(?:_|$)|^_gid$|^_gat$/.test(name));
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];

  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain ? `; Domain=${domain}` : ""}`;
    }
  }
}

function ensureConsentDefault() {
  // Repli si un navigateur ou une politique de scripts a écarté le bootstrap
  // beforeInteractive. Ne répète pas la commande lorsqu'il a déjà été exécuté.
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };
  window.gtag("consent", "default", consentDenied);
}

function loadAnalyticsScript(id: string, onLoad: () => void) {
  const ready = () => {
    onLoad();
    window.dispatchEvent(new Event("achraf:analytics-ready"));
  };
  const existing = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (existing) {
    if (existing.dataset.loaded === "true") ready();
    else existing.addEventListener("load", ready, { once: true });
    return;
  }
  const script = document.createElement("script");
  script.id = scriptId;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  script.addEventListener("load", () => {
    script.dataset.loaded = "true";
    ready();
  }, { once: true });
  document.head.appendChild(script);
}

export function AnalyticsConsent() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const [choice, setChoice] = useState<"accepted" | "rejected" | null>(null);
  const [ready, setReady] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const controller = useRef<ReturnType<typeof createGa4Controller> | null>(null);

  useEffect(() => {
    ensureConsentDefault();
    controller.current = createGa4Controller({
      gtag: (...args) => window.gtag?.(...args),
      loadScript: loadAnalyticsScript,
      origin: () => window.location.origin,
      clearCookies: clearAnalyticsCookies,
      reload: () => window.location.reload(),
    });
    try {
      const stored = window.localStorage.getItem(storageKey);
      setChoice(stored === "accepted" || stored === "rejected" ? stored : null);
    } catch {
      setChoice(null);
    }
    setReady(true);
    const openPreferences = () => setPreferencesOpen(true);
    window.addEventListener("achraf:analytics-preferences", openPreferences);
    return () => window.removeEventListener("achraf:analytics-preferences", openPreferences);
  }, []);

  useEffect(() => {
    if (!ready || !controller.current) return;
    if (choice === "accepted" && measurementId) controller.current.grant(measurementId, pathname);
    else if (choice === "rejected") controller.current.reject();
    else controller.current.visit(pathname);
  }, [choice, pathname, ready]);

  if (!measurementId || !ready || (choice !== null && !preferencesOpen)) return null;

  const isArabic = locale === "ar";
  const save = (next: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // If storage is unavailable, consent applies only to this page session.
    }
    if (next === "rejected") controller.current?.reject();
    setChoice(next);
    setPreferencesOpen(false);
  };

  return (
    <aside
      role="dialog"
      aria-label={isArabic ? "خيارات قياس الزيارات" : "Choix de mesure d’audience"}
      className="fixed inset-x-4 bottom-4 z-200 mx-auto max-w-2xl border border-gold/40 bg-forest-deep p-5 text-cream shadow-2xl sm:p-6"
    >
      <h2 className="font-display text-xl text-gold-light">
        {isArabic ? "خيارات الخصوصية" : "Vos choix de confidentialité"}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-cream/80">
        {isArabic
          ? "نستخدم Google Analytics لقياس زيارات الموقع فقط بعد موافقتك. يمكنك الرفض أو تغيير اختيارك في أي وقت."
          : "Nous utilisons Google Analytics pour mesurer les visites uniquement avec votre accord. Vous pouvez refuser ou modifier votre choix à tout moment."}
        {" "}
        <Link className="underline underline-offset-2" href={localePath(locale, "/mentions-legales#cookies")}>
          {isArabic ? "مزيد من المعلومات" : "En savoir plus"}
        </Link>
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => save("rejected")} className="min-h-11 border border-cream/50 px-5 text-xs font-medium uppercase tracking-wider text-cream">
          {isArabic ? "رفض" : "Refuser"}
        </button>
        <button type="button" onClick={() => save("accepted")} className="min-h-11 bg-gold px-5 text-xs font-medium uppercase tracking-wider text-forest-deep">
          {isArabic ? "قبول" : "Accepter"}
        </button>
        {choice !== null && (
          <button type="button" onClick={() => setPreferencesOpen(false)} className="min-h-11 px-3 text-xs text-cream/70 underline underline-offset-2">
            {isArabic ? "إغلاق" : "Fermer"}
          </button>
        )}
      </div>
    </aside>
  );
}
