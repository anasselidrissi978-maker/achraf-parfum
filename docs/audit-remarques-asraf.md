# Revue des remarques d’Achraf — 29 novembre 2026

Branche : `feat/achraf-client-feedback`. Cette branche ne modifie ni les prix ni les stocks en base. La migration SQL n'a pas été exécutée sur la base du site et aucun déploiement n'a été effectué.

| Demande | État | Preuve / limite |
|---|---|---|
| Logo retenu | Terminé | Tracé vectoriel de l'image fournie : `public/brand/achraf-parfum-header.svg`, `achraf-parfum-light.svg`, `achraf-parfum-crown.svg`, `app/icon.svg`. La couronne et les lettres ont été conservées dans le même tracé. Aperçu local contrôlé après correction de la marge de coupe. |
| Identité multimarque, navigation, accueil compact | Terminé | `app/page.tsx`, `components/home/*`, `components/layout/{Header,Footer,MobileNav}.tsx`, `lib/nav.ts`. Les sections et marques lisent le catalogue public ; 125 produits actifs et six marques avec produits ont été constatés lors de l'audit. |
| Catégories, produits, avis | Partiel | Les catégories et produits sont réels. La section Google renvoie vers la fiche et le lien d'avis présent dans `/connect` ; aucune note ni aucun témoignage n'est affiché sans accès officiel aux données d'avis. |
| FAQ accueil et page dédiée | Terminé | Dix questions à l'accueil, douze dans `lib/data/faq.ts`, accordéons FR/AR et liens vers les politiques. |
| Checkout FR/AR sur une page | Vérifié en recette locale | La livraison à domicile et le paiement en espèces à la livraison sont les seuls modes proposés. Le formulaire, ses erreurs et la confirmation sont traduits. Le retrait est rejeté par l’action serveur et par PostgreSQL. Le test inclut un ancien enregistrement et son historique. |
| Blog et guides | Vérifié | Dix guides en français et en arabe. Les deux versions ont une URL canonique propre et des liens de langue réciproques. Les 66 sujets audités figurent dans [l’inventaire](inventaire-blog-reference.csv). Le journal reste géré dans le dépôt. |
| Politiques indépendantes | Conditions CEO intégrées | Cinq pages FR/AR. Retour sous 48 h pour parfum non ouvert, livraison 20/35 MAD avec délais, gratuité dès 2 articles éligibles hors décants, remboursement/échange et retour payé par Achraf. Les informations légales et conditions non fournies restent absentes. |
| SEO, responsive et performance | Vérifiés en recette locale | Contrôles des pages, du logo, des catégories et des produits sous Chromium à 390 et 1 440 px. Résultats reproductibles et limites dans [la recette de la PR](qa/pr6/README.md). |
| Classification des 125 références | Inventaire public terminé, validation éditoriale requise | 125 fiches publiques récupérées depuis le sitemap, avec 26 IBRAQ, 13 GISSAH, 39 Gulf Orchid, 24 Maison Asrar, 22 Riiffs Perfumes et 1 NUSUK. Voir `docs/catalogue/classification-125.csv`. |

## Fiche Google et avis réels

La fiche officielle identifiée est « Achraf Parfum », place ID `ChIJD8be9YYtpg0R_a4rMoWYaIw`, adresse 19/3 Lotissement Essafa, Oulfa, Casablanca 20260. La page `/connect` contient le lien d'avis `https://g.page/r/Cf2uKzKFmGiMEAE/review`. L’accueil affiche désormais une section compacte « Nos avis Google » / « آراءنا على Google » avec un bouton unique vers la fiche officielle, sans note ni commentaire copié.

L’intégration API Google Business Profile/OAuth est abandonnée sur décision CEO. Aucun service payant, widget tiers, note ou témoignage n’est utilisé.

## Conditions à faire confirmer par Achraf Parfum

| À faire valider | Décision attendue du client |
|---|---|
| Livraison | Zones desservies, transporteurs et délais d’expédition non fournis. Le barème publié est Casablanca 20 MAD / hors Casablanca 35 MAD, gratuité dès 2 articles éligibles hors décants. |
| Annulations | Canal de demande, étape limite de traitement, prise en charge et conséquences si le colis est déjà parti. |
| Retours | Délai et éligibilité intégrés : 48 h pour parfum non ouvert ; parfums ouverts refusés sauf défaut/erreur et droits légaux. Les modalités propres aux décants restent à préciser. |
| Colis non conforme | Délai de signalement, justificatifs, frais et procédure de traitement pour un colis endommagé, un article erroné ou manquant. |
| Remboursements | Mode de remboursement après paiement à la livraison, délais, point de départ, frais remboursables et cas de remboursement partiel. |
| Garantie et authenticité | Preuves ou engagements que la boutique souhaite publier, traitement d’une contestation et interlocuteur. |
| Communications de commande | Confirmer l’existence d’un suivi, les canaux utilisés et les délais qu’on peut annoncer. |
| Mentions légales | Raison sociale, registre du commerce, identifiant fiscal, responsable de publication et coordonnées de l’hébergeur. |

Le retrait en magasin et son mode de paiement sont supprimés des nouvelles commandes en ligne. L’adresse, les horaires et les liens de visite de la boutique physique restent disponibles.

## Vérifications et décision de mise en ligne

Les preuves se trouvent dans [la recette de la PR](qa/pr6/README.md). **NO-GO production maintenu.** La recette locale est l’environnement de test autorisé ; la migration finale doit attendre une sauvegarde vérifiée, une procédure de rollback relue et le GO CEO. Aucune dépense ni activation d’API payante. Aucune écriture sur la base de production.
