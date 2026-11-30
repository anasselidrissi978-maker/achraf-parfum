export const consentDenied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

export const consentGranted = { ...consentDenied, analytics_storage: "granted" } as const;

// Aucun appel réseau avant l'accord : ce bootstrap ne fait qu'initialiser
// dataLayer et la valeur par défaut de Consent Mode V2.
export const consentBootstrap = `window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('consent','default',${JSON.stringify(consentDenied)});`;

type Gtag = (...args: unknown[]) => void;

type Ga4Runtime = {
  gtag: Gtag;
  loadScript: (measurementId: string, onLoad: () => void) => void;
  origin: () => string;
  clearCookies: () => void;
  reload: () => void;
};

const staticRoutes = new Set([
  "a-propos", "bientot-disponible", "boutique", "coffrets", "collections",
  "commande", "comparateur", "compte", "contact", "faq", "favoris",
  "ibraq", "inspirations", "journal", "maisons", "mentions-legales",
  "nouveautes", "panier", "promotions", "quiz",
]);
const dynamicRoutes = new Set(["parfum", "maisons", "collections", "inspirations", "journal"]);

/** Ne transmet ni query, ni fragment, ni segment libre pouvant contenir une donnée personnelle. */
export function pagePath(pathname: string): string {
  const path = pathname.split(/[?#]/, 1)[0];
  const match = path.match(/^\/(fr|ar)(?:\/(.*))?$/);
  if (!match) return "/autre";
  const locale = match[1];
  const segments = (match[2] ?? "").split("/").filter(Boolean);
  if (segments.length === 0) return `/${locale}`;
  if (segments.length === 1 && staticRoutes.has(segments[0])) return `/${locale}/${segments[0]}`;
  if (segments.length === 2 && dynamicRoutes.has(segments[0])) return `/${locale}/${segments[0]}/[slug]`;
  if (segments.length === 2 && segments[0] === "commande" && segments[1] === "confirmation") {
    return `/${locale}/commande/confirmation`;
  }
  return `/${locale}/autre`;
}

/** Une instance par onglet : un config et un page_view par changement de chemin. */
export function createGa4Controller(runtime: Ga4Runtime) {
  let granted = false;
  let configured = false;
  let scriptLoaded = false;
  let currentRoute = "/";
  let lastTrackedRoute: string | null = null;
  let currentId: string | null = null;

  const sendPageView = () => {
    if (!granted || !scriptLoaded || !currentId || currentRoute === lastTrackedRoute) return;
    lastTrackedRoute = currentRoute;
    const safePath = pagePath(currentRoute);
    runtime.gtag("event", "page_view", {
      send_to: currentId,
      page_path: safePath,
      page_location: `${runtime.origin()}${safePath}`,
    });
  };

  return {
    visit(pathname: string) {
      currentRoute = pathname.split(/[?#]/, 1)[0];
      sendPageView();
    },
    grant(measurementId: string, pathname: string) {
      currentRoute = pathname.split(/[?#]/, 1)[0];
      if (!granted) {
        granted = true;
        runtime.gtag("consent", "update", consentGranted);
      }
      if (!configured) {
        configured = true;
        currentId = measurementId;
        runtime.gtag("js", new Date());
        // La mesure automatique des changements d'historique doit aussi être
        // désactivée dans le flux GA4 pour éviter les doublons avec ces vues.
        runtime.gtag("config", measurementId, {
          send_page_view: false,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
        });
        runtime.loadScript(measurementId, () => {
          scriptLoaded = true;
          sendPageView();
        });
      } else {
        sendPageView();
      }
    },
    reject() {
      const wasActive = granted || configured;
      granted = false;
      configured = false;
      scriptLoaded = false;
      currentId = null;
      lastTrackedRoute = null;
      runtime.gtag("consent", "update", consentDenied);
      runtime.clearCookies();
      if (wasActive) runtime.reload();
    },
  };
}
