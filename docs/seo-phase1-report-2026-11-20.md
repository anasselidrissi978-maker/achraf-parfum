# Achraf Parfum — phase 1 SEO, rapport avant/après

Date : 20 novembre 2026. Branche : `fix/seo-catalog-pagination-phase1`. Base : `origin/main` au commit `832c415` (correction 5xx déjà fusionnée). Aucun déploiement en production ni changement de données.

## Résultats

| Contrôle | Avant, site public / branche principale | Après, build local de la branche |
| --- | --- | --- |
| Sitemap | 306 URL distinctes, 153 FR et 153 AR | Les mêmes 306 URL ; aucune URL retirée ni ajoutée |
| Accès aux 306 URL | 306 réponses HTTP 200, après la correction 5xx | 306 réponses HTTP 200 ; aucune redirection nécessaire |
| Canonicals / hreflang des 306 URL | 306 canonicals alignées ; alternates FR, AR, x-default présents | 306 canonicals alignées ; alternates FR, AR, x-default présents ; aucune balise `noindex` |
| Fiches auparavant sans lien entrant depuis une URL du sitemap | 106, soit 53 par langue | Les 106 sont désormais liées en HTML depuis les pages de boutique, y compris les nouvelles pages paginées |
| Fiches accessibles par les pages de boutique | 16 visibles par langue sur la première page, les autres derrière « Voir plus » | 125 sur 125 par langue, réparties sur 8 pages avec liens HTML numérotés |
| Collections | 8 cartes annonçaient « 0 parfums » | 5 collections ayant des produits sont affichées avec leurs comptes réels ; les autres URL restent accessibles |
| Nos marques | Aucune marque affichée | 6 marques actives liées à une boutique filtrée avec des produits réels |
| Quiz | « 0 références », recommandations vides | 125 références lues du catalogue public ; 3 questions fondées sur les données disponibles et 3 recommandations liées aux fiches |

## Corrections livrées

- Les pages Collections et Nos marques lisent le catalogue public existant. Les cartes sans produit sont masquées, sans suppression de leurs URL historiques. Leurs liens utilisent la langue courante.
- Le quiz utilise le même catalogue public que la boutique. Les questions basées sur les saisons, le sillage et une note de satisfaction fictive ont été retirées : ces valeurs ne sont pas renseignées de façon fiable dans le catalogue public. Le parcours FR/AR et les métadonnées du quiz sont localisés. Un prix absent n'est pas affiché comme un prix réel.
- La boutique affiche 16 produits par page sur les URL sans filtre. Les pages 1 à 8 sont accessibles par de vrais éléments `<a href>`, visibles dans le HTML initial en FR et AR. Chaque page a une canonical propre et des alternates FR/AR correspondants. Les résultats filtrés conservent le comportement interactif existant et leur canonical reste la boutique de la langue.
- Les métadonnées et les libellés des index Collections et Nos marques ont été localisés. Le schéma `CollectionPage` de Nos marques utilise désormais l'URL localisée.

## Vérifications effectuées

1. `npm run lint` : aucune erreur ni avertissement.
2. `npm run build` : compilation, vérification des types et génération des pages réussies.
3. Crawl HTTP local des 306 URL relevées sur le site public avant les changements : 306/306 en 200, canonical exacte 306/306, hreflang FR/AR/x-default 306/306, zéro `noindex`.
4. Comparaison des sitemaps public et local : ensembles identiques de 306 URL.
5. Analyse du HTML des 8 pages de boutique en FR et des 8 en AR : 16 pages en 200, 16 canonicals correctes, 16 paires FR/AR correctes, liens HTML de la première page vers les 7 autres ; union de 250/250 fiches produit, y compris 106/106 auparavant sans lien entrant.
6. Navigation dans le navigateur : pagination FR page 1 → page 2 avec produits distincts ; recherche « musk » et disparition de la pagination SEO lorsque le filtre agit ; boutique AR mobile à 390 px, filtre GISSAH (13 résultats), Nos marques → NUSUK → boutique filtrée (1 résultat), quiz AR complet et liens vers des fiches réelles. L'écran de résultats du quiz ne provoque plus de défilement horizontal à 390 px (`scrollWidth` 380 px).
7. Revue des fichiers modifiés : uniquement pages et composants publics, métadonnées, pagination et ce rapport. Aucun fichier de commandes, de prix, de produits, d'administration, de migration ou d'écriture Supabase n'est modifié. Les fonctions de lecture du catalogue public existantes sont réutilisées.

## Limites et suite

- Ces contrôles portent sur un build local de la branche et sur l'état public relevé le 20 novembre. Ils ne prouvent pas encore le comportement après déploiement en production ; la production reste inchangée jusqu'au GO explicite. La PR peut déclencher des prévisualisations Vercel automatiques.
- La validation Search Console lancée le 18 novembre pour les erreurs 5xx reste à suivre dans Search Console. Les données d'indexation actuelles ne sont pas accessibles avec le compte disponible ; ce rapport mesure l'accès et les liens HTML, pas l'indexation effective par Google.
- Certaines fiches et pages de collection AR contiennent encore des textes produit en français lorsque les traductions source manquent. Leur traduction éditoriale relève de la phase suivante et ne doit pas être inventée.
- Les collections sans produit restent accessibles via leurs URL historiques et le sitemap. Leur contenu et leur stratégie d'indexation pourront être revus séparément sans casser les 306 URL existantes.

La PR est destinée à une revue ; aucune fusion ni mise en production n'est autorisée par ce rapport.
