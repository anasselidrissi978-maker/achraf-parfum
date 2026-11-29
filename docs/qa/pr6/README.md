# PR #6 — preuves de recette

Statut de livraison : **NO-GO production**. Cette recette reste sur la branche `feat/achraf-client-feedback`; aucune écriture de production ni API payante n’a été utilisée.

## Couverture exécutée

- `npm run build` : compilation Next.js, TypeScript, lint et génération des routes réussis.
- Parcours navigateur Chromium, desktop 1440 px et mobile simulé 390 px : accueil, catégories, fiche produit, panier, checkout FR/AR et confirmation.
- Checkout : livraison à domicile uniquement, paiement à la livraison, adresse/ville/téléphone/CGV obligatoires, double-clic et répétition de requête idempotents, total falsifié et anciens champs pickup refusés sans écriture.
- Journal arabe : index, 10 articles, titres/extraits/corps, canonical, hreflang et sitemap.
- Avis Google : section compacte FR/AR vérifiée à 390 px et 1440 px ; le bouton unique contient le Place ID officiel et ouvre Google Maps en HTTP 200. Aucun avis, note ou API n’est intégré. Captures `apres-google-fr-mobile.jpg`, `apres-google-fr-desktop.jpg`, `apres-google-ar-mobile.jpg`, `apres-google-ar-desktop.jpg`.
- Navigation FR/AR : FAQ, cinq politiques, carrousel journal, aucune erreur JavaScript.
- Migration SQL appliquée uniquement à la base locale isolée `achraf_pr6_recette`; historique d’une ancienne commande vérifié après migration.
- Panier mixte/éligibilité : un panier de 2 décants de recette reste facturé 35 MAD hors Casablanca ; les décants ne déclenchent pas la gratuité.
- Administration : transaction locale Lattafa vérifiée — création, publication, modification (nom/genre/prix), dépublication, puis rollback de la transaction ; les références existantes restent intactes.

Les résultats bruts sont dans [`resultats-navigateur.json`](./resultats-navigateur.json) et [`resultats-postgresql.txt`](./resultats-postgresql.txt). Les captures avant/après sont dans ce dossier : `avant-*`, `apres-*`, et `confirmation-*`.

## Performance

Le benchmark navigateur mesure trois passages à froid par URL et par build sur le même jeu de données synthétique local. Les valeurs TTFB/LCP sont indicatives de cette recette, pas un RUM de production; le JSON conserve les mesures avant/après et les tailles HTML/JS.

## Prévisualisation

La compilation locale est verte. La prévisualisation Vercel de la branche a répondu HTTP 200 lors du contrôle précédent; après ce dernier commit, le statut exact doit être relu dans les checks GitHub/Vercel avant validation CEO.

## Blocages de validation client

Les règles CEO intégrées sont : 20/35 MAD selon la ville, jour même/sous 24 h, paiement à la livraison, gratuité dès 2 articles éligibles hors décants, retour sous 48 h pour parfum non ouvert, remboursement ou échange pour article cassé/incorrect et retour payé par Achraf. Les informations encore absentes (annulation, remboursement détaillé, garantie et identité légale) restent non publiées.

Limites restantes : pas de test d’un compte admin réel, pas de test sur appareils physiques Safari/Android, et les vrais avis Google n’ont pas été injectés sans intégration/API autorisée. La recette locale reste l’environnement de test autorisé ; aucun deuxième projet Supabase hébergé n’est requis.

## Catégories et collections — recette locale

La navigation commerciale par Designer/Niche/Dupes/Coffrets est abandonnée sur décision CEO. Elle est remplacée par les 10 marques ordonnées : Gulf Orchid, Riiffs, Maison Asrar, IBRAQ, GISSAH, Afnan, Lattafa, Maison Alhambra, Zimaya et NUSUK. Les 10 liens restent visibles, y compris les marques sans produit ; leurs pages affichent « Collection bientôt disponible » en FR/AR. Les collections Homme, Femme et Mixte restent inchangées.

Le catalogue de recette contient 3 produits dans la seule catégorie `Parfums` (Ateeq, Majestic Rose, Privé Noir). La classification individuelle des 125 parfums est abandonnée sur décision CEO ; la navigation se fait désormais directement par marque.

| Collection | Produits associés en recette | FR | AR |
|---|---:|---|---|
| Homme | 1 | navigation + fiche produit OK | navigation + fiche produit OK |
| Femme | 1 | navigation + fiche produit OK | navigation + fiche produit OK |
| Mixte / Unisexe | 1 | navigation + fiche produit OK | navigation + fiche produit OK |
| Orientale | 0 | redirection contrôlée vers collections | redirection contrôlée vers collections |
| Niche | 0 | redirection contrôlée, aucun produit | redirection contrôlée, aucun produit |
| Luxe | 0 | redirection contrôlée vers collections | redirection contrôlée vers collections |
| Été | 0 | redirection contrôlée vers collections | redirection contrôlée vers collections |
| Hiver | 0 | redirection contrôlée vers collections | redirection contrôlée vers collections |

Chaque URL a été ouverte dans Chromium mobile simulé en FR et AR; le test vérifie la destination, les liens produit et l’absence de faux succès HTTP-only. Les nombres ci-dessus sont ceux de la recette synthétique, pas une extrapolation du catalogue client.
