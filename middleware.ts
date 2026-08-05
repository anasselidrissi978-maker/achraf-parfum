/**
 * Enregistrement de la logique de bord.
 *
 * `proxy.ts` reste la source unique du routage des locales (convention Next 16).
 * Next 15 ne lit que `middleware.ts` : ce fichier se contente d'enregistrer la
 * fonction `proxy`. Sans lui, `proxy.ts` n'est jamais compilé et toutes les URL
 * `/fr/...` et `/ar/...` renvoient une 404.
 *
 * Le `matcher` doit être écrit littéralement ici : Next l'analyse statiquement et
 * ne sait pas le suivre à travers un ré-export. Garder en phase avec `proxy.ts`.
 *
 * À la migration vers Next 16 : supprimer ce fichier, `proxy.ts` sera lu directement.
 */
export { proxy as middleware } from "./proxy";

export const config = {
  matcher: [
    // Tout sauf les routes internes et les fichiers de `public/` (avec extension).
    "/((?!api|_next/static|_next/image|_next/data|.*\\..*).*)",
  ],
};
