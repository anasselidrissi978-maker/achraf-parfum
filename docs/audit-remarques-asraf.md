# Revue des remarques d’Asraf — 29 novembre 2026

Branche : `feat/achraf-client-feedback`. Cette branche ne modifie ni les prix ni les stocks en base. La migration SQL n'a pas été exécutée sur la base du site et aucun déploiement n'a été effectué.

| Demande | État | Preuve / limite |
|---|---|---|
| Logo retenu | Terminé | Tracé vectoriel de l'image fournie : `public/brand/achraf-parfum-header.svg`, `achraf-parfum-light.svg`, `achraf-parfum-crown.svg`, `app/icon.svg`. La couronne et les lettres ont été conservées dans le même tracé. Aperçu local contrôlé après correction de la marge de coupe. |
| Identité multimarque, navigation, accueil compact | Terminé | `app/page.tsx`, `components/home/*`, `components/layout/{Header,Footer,MobileNav}.tsx`, `lib/nav.ts`. Les sections et marques lisent le catalogue public ; 125 produits actifs et six marques avec produits ont été constatés lors de l'audit. |
| Catégories, produits, avis | Partiel | Les catégories et produits sont réels. La section Google renvoie vers la fiche et le lien d'avis présent dans `/connect` ; aucune note ni aucun témoignage n'est affiché sans accès officiel aux données d'avis. |
| FAQ accueil et page dédiée | Terminé | Dix questions à l'accueil, douze dans `lib/data/faq.ts`, accordéons FR/AR et liens vers les politiques. |
| Checkout une page, règles de remise, anti-doublon | Partiel | `app/commande/*` et migration additive `supabase/migrations/202611280001_idempotent_checkout.sql`. Validation serveur et client. Le barème est lu depuis `store_settings` par une fonction publique en lecture seule ; la validation bloque si le total calculé par la base diffère du total affiché. Le SQL a été testé dans une base locale jetable : même clé = même commande ; données modifiées, paiement incompatible et total différent rejetés. Tests de navigation interactifs et vraie commande non exécutés. Déploiement impossible tant que la migration n'est pas approuvée/appliquée. |
| Blog et guides | Partiel | Inventaire de 66 articles publics dans `inventaire-blog-reference.csv` : titre, présence du H1, nombre de H2/H3, présence de la métadescription, liens internes, intention et pertinence. 47 sujets potentiellement pertinents, dont plusieurs sous réserve de disponibilité des références ; 19 sujets Lattafa non retenus. Dix guides originaux sont présents, dont quatre nouveaux. L'admin existant ne comprend pas de gestion des articles. Les articles restent en français ; les routes arabes indiquent cette limite et sont `noindex`. |
| Politiques indépendantes | Partiel | Cinq pages FR/AR créées : livraison, retours, remboursements, paiement, authenticité. Seuls les faits vérifiés sont affirmés ; les pages restent `noindex` avant validation commerciale. |
| SEO et responsive | Partiel | Sitemap alimenté par les produits/marques actifs, collections vides retirées, métadonnées et logo social revus. Build, TypeScript, ESLint et tests GA4 passent. Contrôles HTTP FR/AR réussis. Contrôles visuels et capture mobile bloqués par l'indisponibilité du navigateur de test. |

## Fiche Google et avis réels

La page `/connect` de l'autre branche contient `https://g.page/r/Cf2uKzKFmGiMEAE/review` et l'identifiant de lieu `ChIJD8be9YYtpg0R_a4rMoWYaIw`. La section actuelle propose « Voir la fiche Google » et « Laisser un avis », sans données inventées.

L'API officielle Google Business Profile permet de lire les avis, leur nombre et la note moyenne avec un projet approuvé et une autorisation OAuth de gestion de la fiche. La disponibilité de l'accès gestionnaire ne fournit pas à elle seule les identifiants OAuth à l'application. L'API Places est facturable pour les champs d'avis. Aucun service payant ni widget tiers n'a été activé. Sources : [Google Business Profile Reviews](https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list), [mise en place de l'API](https://developers.google.com/my-business/content/basic-setup), [tarification des champs Places](https://developers.google.com/maps/documentation/places/web-service/place-details).

## Conditions à faire confirmer par Achraf Parfum

1. Délais de livraison et transporteurs par ville ; frais réels et seuil de gratuité dans `store_settings`. Après la migration, le site lit ce paramétrage et bloque le checkout s'il est indisponible. Les valeurs de repli historiques (`35 MAD`, seuil `500 MAD`) restent à vérifier avant publication.
2. Retour d'un parfum scellé, ouvert ou utilisé ; retour d'un décant ; délais, frais et procédure selon chaque cas, dans le respect des droits du consommateur.
3. Annulation : jusqu'à quel stade de préparation/expédition et par quel canal.
4. Colis endommagé, mauvais produit ou produit manquant : justificatifs, délai de signalement, prise en charge du renvoi et solution offerte.
5. Remboursement : moyen utilisé, délai, point de départ, frais éventuels et cas d'un retrait en magasin.
6. Mentions légales : registre du commerce, identifiant fiscal, directeur de publication et hébergeur. La page existante les signale comme à compléter et reste `noindex`.

## Vérifications et limites

- `npx tsc --noEmit` : OK.
- `npm run lint` : OK.
- `npm run build` : OK.
- `npm run test:ga4` : 8 tests réussis.
- Base PostgreSQL locale jetable : migration SQL, lecture du barème et tests de réessai/conflit/paiement incompatible/total différent réussis, puis base supprimée.
- HTTP sur le build local : accueil FR/AR, fiche produit et schéma Product, pages de marque FR/AR, catégories, panier, commande, FAQ, journal, politiques, ressources de marque et page NFC. Le sitemap contient 303 URL uniques. Une marque inconnue et une page de catalogue hors limites renvoient 404. L’accès anonyme à la page de commandes de l’administration renvoie vers la connexion.
- Tests interactifs mobile/desktop, erreurs JavaScript, checkout complet, administration et captures avant/après : non exécutés ; l'hôte du navigateur de test est indisponible. Aucune vraie commande client n'a été créée.
- Comparaison chiffrée des performances avant/après : non réalisée faute d'outil de navigateur utilisable et de mesure de référence reproductible.

**Verdict production : NO-GO** tant que la migration, les conditions commerciales, le montant affiché au checkout et le parcours interactif FR/AR ne sont pas validés. Coût supplémentaire engagé : 0 MAD.
