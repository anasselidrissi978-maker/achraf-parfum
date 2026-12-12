# ACHRAF PARFUM — SEO Google, phase 2

**Rapport CEO — 12 décembre 2026, Casablanca.** Périmètre : recherche Google, zéro dépense. Les données ci-dessous proviennent de la propriété Search Console `achrafparfum.ma`, de GA4 « Achraf Parfum - Site Web », du catalogue public et de contrôles du site. Les chiffres de Search Console sont des moyennes et ne représentent pas une position fixe sur tous les téléphones ou dans toutes les villes.

## Décision et état de livraison

Les modifications ciblées IBRAQ sont prêtes dans la branche `codex/seo-google-phase2-2026-12-11`. **Elles ne sont pas encore en production** : la demande d'indexation des URL modifiées devra suivre la mise en ligne. Aucun avis Google, annuaire, contact fournisseur ou backlink n'a été publié. Le checkout, Supabase, les prix, le catalogue et les styles n'ont pas été modifiés.

## 1. Résultats et opportunité IBRAQ

| Fenêtre Search Console | Clics | Impressions | CTR | Position moyenne | Requêtes visibles | Mobile |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Relevé du 11 décembre, période finissant le 9 décembre | 9 | 260 | 3,5 % | 7,4 | 51 | 242 impressions |
| Relevé du 12 décembre, période du 13 novembre au 10 décembre | 10 | 301 | 3,3 % | 7,2 | 62 | 283 impressions, 9 clics |

L'accueil français passe de **234 impressions et 9 clics** à **274 impressions et 10 clics** sur le relevé suivant. Sa métadonnée reste inchangée. Le nouveau jour de données explique une partie de la progression : il ne faut pas attribuer ces résultats aux modifications de cette branche, encore hors ligne.

Les **14 requêtes IBRAQ/إبراق totalisent 66 impressions et aucun clic** dans le nouveau relevé, contre 13 requêtes et 55 impressions dans le relevé initial. Les lignes « requête × page » peuvent se recouvrir et ne doivent pas être additionnées aux 66 impressions.

| Requête | Impressions | Position moyenne | URL montrées par Search Console |
| --- | ---: | ---: | --- |
| إبراق للعطور | 38 | 3,3 | `/fr` (38) ; `/ar/boutique` (8) |
| ibraq parfum | 7 | 8,0 | `/fr` |
| parfum ibraq femme | 5 | 10,0 | `/fr` |
| ibrak parfum | 4 | 8,8 | `/fr` |
| ibraq parfum casablanca | 2 | 1,5 | `/fr/ibraq` |
| ibraq casablanca | 2 | 2,0 | `/fr` (1) ; `/fr/ibraq` (1) |
| عطر إبراق نسائي | 2 | 3,5 | `/fr` |
| ابراق | 1 | 1,0 | `/fr` |
| ibraq parfum maroc | 1 | 3,0 | `/fr/ibraq` |
| سعر عطر إبراق | 1 | 5,0 | `/fr` |
| عطور إبراق | 1 | 5,0 | `/fr` |
| ibraq parfums | 1 | 11,0 | `/fr` |
| ibraq soul diamond | 1 | 12,0 | `/fr` |
| ibraq | 1 | 64,0 | ancienne URL `/ibraq`, redirigée vers `/fr/ibraq` |

**Lecture commerciale.** La requête arabe générique est très majoritairement attribuée à l'accueil français, alors que la page arabe de marque ne reçoit que 2 impressions tous termes confondus. Sur la recherche Google mobile avec `gl=ma`, l'intention de « إبراق للعطور » est aussi navigationnelle : le site officiel IBRAQ et ses versions régionales occupent les premiers résultats observés. Pour « IBRAQ Maroc », les vendeurs marocains affichent la marque et le pays dès le titre, avec une proposition de catalogue ou de produit. La page Achraf avait un H1 réduit à « IBRAQ » et une introduction réduite au mode d'emploi du filtre. Ces observations justifient une page de marque plus explicite ; elles ne garantissent pas que Google affichera le titre proposé.

**Modifications réalisées.** Les pages [FR](https://www.achrafparfum.ma/fr/ibraq) et [AR](https://www.achrafparfum.ma/ar/ibraq) ont désormais un titre, une description et un H1 comprenant naturellement IBRAQ, et إبراق dans la version arabe. Le texte précise la sélection et Oulfa/Casablanca sans prix, avis ou promotion inventés. Les filtres emploient des libellés IBRAQ explicites. La page expose une liste structurée des 26 fiches réellement publiées. Le lien IBRAQ déjà présent sur [l'accueil FR](https://www.achrafparfum.ma/fr) et [l'accueil AR](https://www.achrafparfum.ma/ar) porte une ancre descriptive adaptée à la langue ; les cartes de la page de marque relient les 26 produits. Les URL filtrées restent canoniques vers la page de marque, et `/fr/maisons/ibraq` redirige vers `/fr/ibraq`, évitant une seconde page de marque concurrente. Le catalogue observé contient 2 produits femme, 24 mixtes et aucun homme : le titre ne promet plus de sélection homme.

## 2. Requêtes commerciales et CTR

| Opportunité | Signal Search Console au 12 décembre | URL actuellement montrée | Décision |
| --- | --- | --- | --- |
| IBRAQ Maroc / IBRAQ Casablanca | « ibraq parfum maroc » 1 imp., pos. 3 ; « ibraq parfum casablanca » 2 imp., pos. 1,5 ; « ibraq casablanca » 2 imp., pos. 2 | `/fr/ibraq`, parfois `/fr` | Concentrer l'intention marque sur `/fr/ibraq` ; aucun nouveau silo local. |
| إبراق للعطور المغرب | La variante exacte n'apparaît pas dans les 62 requêtes ; « إبراق للعطور » 38 imp., pos. 3,3 | `/fr`, `/ar/boutique` | Renforcer `/ar/ibraq` et le lien interne arabe, mesurer après indexation. |
| Parfum IBRAQ femme | 5 imp., pos. 10, zéro clic | `/fr` | Titre de marque et filtre femme explicites ; 2 produits femme réellement publiés. |
| AKOYA GISSAH | « akoya gissah » 5 imp., pos. 9,4 ; « gissah akoya » 2 imp., pos. 10 ; « parfum akoya gissah » 1 imp., pos. 9 | `/fr` | Fiche AKOYA et page GISSAH déjà disponibles ; volume insuffisant pour réécrire leurs titres aujourd'hui. |
| GISSAH Maroc | La variante exacte n'apparaît pas dans les 62 requêtes | — | Conserver la page GISSAH et le guide existants ; suivre les impressions par URL. |
| Maison Asrar Maroc | « maison asrar belgravia maroc » 2 imp., pos. 6 ; « maison asrar casablanca » 1 imp., pos. 6 | `/fr` | Page marque et fiche BELGRAVIA existantes ; attendre plus de données avant une modification. |
| Parfumerie Oulfa | 2 imp., pos. 7,5, zéro clic | `/fr` | Priorité locale GBP ; ne pas modifier le titre de l'accueil qui produit 10 clics. |
| Parfumerie Casablanca | « casablanca parfum » 1 imp., pos. 7 ; « parfum casablanca prix maroc » 1 imp., pos. 5 | `/fr` | Signal trop faible pour une nouvelle page. |
| Parfum original Maroc | La variante exacte n'apparaît pas dans les 62 requêtes | — | Guide d'authenticité déjà publié ; pas de page ou promesse supplémentaire. |

Les requêtes « parfum assaf maroc » (8 impressions) et « renzo parfum » (6 impressions) ne justifient aucune page de marque sans vérification d'une offre réellement commercialisée. Aucun prix d'achat du fichier Excel n'a été utilisé ou exposé. La baisse du CTR agrégé s'explique arithmétiquement par la hausse plus rapide des impressions ; le changement de titre est réservé à IBRAQ, où le défaut de correspondance page/requête est visible. Les titres de l'accueil, d'AKOYA, de GISSAH et de Maison Asrar restent inchangés.

## 3. Indexation et contrôle technique

Le rapport de couverture Search Console, mis à jour le **7 décembre**, passe de **43 pages indexées / 295 non indexées** le 30 novembre à **49 / 294**. Les motifs non indexés affichés sont : 259 « découverte, actuellement non indexée », 14 redirections, 8 autres canoniques, 8 « explorée, actuellement non indexée », 2 robots.txt, 1 `noindex`, 1 404 et 1 erreur serveur. Les 259 URL découvertes requièrent une priorisation éditoriale, mais ne prouvent pas une panne technique sur chaque fiche.

L'erreur serveur encore affichée vise l'ancienne `/fr/maisons/ibraq`, explorée pour la dernière fois le 30 octobre. Le 12 décembre, cette URL répond **301** vers `/fr/ibraq`, qui répond **200**. La validation Search Console lancée le 18 novembre peut rester en attente jusqu'à un nouveau passage de Google. Le 404 concerne l'URL malformée `/$`, sans page commerciale à réparer. Les redirections, canoniques, exclusions privées et légales observées ne sont pas des anomalies à « corriger » en masse.

Le build local confirme **200**, canonique propre, alternates `fr`/`ar`/`x-default` et `index, follow` sur les échantillons produits `/fr/parfum/musk-luban` et `/ar/parfum/musk-luban`, marques GISSAH et Maison Asrar FR/AR, et collections femme FR/AR. Les pages IBRAQ FR/AR sont dans un sitemap de 320 URL ; leurs listes structurées contiennent 26 produits. Après déploiement, inspecter `/fr/ibraq` et `/ar/ibraq` dans Search Console et demander leur indexation si Google voit la nouvelle version. Ne pas demander l'indexation du code local non déployé.

## 4. Autorité, référencement local et avis

Le profil Google Business observé affiche **18 avis**, une note de **5,0**, **44 interactions** dans le panneau propriétaire et **10 avis sans réponse**. Sur « parfumerie Oulfa » mobile au Maroc, le bloc local observé présente Aromatic Oulfa, Andalocy et Omilise parmi les premiers profils ; Achraf Parfum n'est pas dans les trois premiers de cette observation ponctuelle. La priorité est de vérifier la cohérence des horaires : le site affiche 10 h 30–23 h alors que le profil indiquait 10 h dans le précédent audit. Corriger seulement après confirmation des horaires réels.

Deux pistes gratuites vérifiées : [Kerix](https://www.kerix.net/fr/faq) propose une fiche d'entreprise de base gratuite, mais son offre de lien vers le site est présentée comme payante ; c'est donc une **citation locale**, pas un backlink gratuit garanti. [Go Africa Online](https://www.goafricaonline.com/inscription) permet une inscription gratuite d'entreprise ; la présence d'un lien cliquable et son intérêt SEO devront être contrôlés avant toute inscription. La [page de contact IBRAQ UK](https://ibraquk.com/pages/contact) reçoit des demandes de partenariat ou de distribution ; une présence « revendeur » ne serait envisageable qu'avec une relation fournisseur vérifiée. [Maison Asrar](https://maisonasrar.com/pages/contact) affiche un contact, sans programme de revendeurs public trouvé. Aucun message ni inscription n'a été envoyé. Pas de lien artificiel ni d'affirmation « revendeur officiel » sans preuve.

### Réponses aux avis à valider, non publiées

| Auteur et avis visible | Proposition |
| --- | --- |
| Kawhi Kant — 5 étoiles, sans texte | Merci Kawhi pour votre note et votre visite chez Achraf Parfum. Au plaisir de vous revoir à Oulfa. |
| reda berrada — « Parfum authentique 👍🏻👍🏻 » | Merci Reda pour votre retour sur le parfum. Votre confiance nous fait plaisir, et nous espérons vous revoir bientôt. |
| Omar Rakba — 5 étoiles, sans texte | Merci Omar d'avoir pris le temps de nous laisser cinq étoiles. À bientôt chez Achraf Parfum. |
| Halima Khabar — 5 étoiles, sans texte | Merci Halima pour votre note. Nous serons ravis de vous accueillir de nouveau à la boutique. |
| Imane Deffali — 5 étoiles, sans texte | Merci Imane pour votre visite et pour ces cinq étoiles. À bientôt chez Achraf Parfum. |
| ABDERRAHMANE EZZAYTOUNI — 5 étoiles, sans texte | Merci Abderrahmane pour votre soutien et votre note. Au plaisir de vous revoir à Oulfa. |
| Hamza Tiyan — 5 étoiles, sans texte | Merci Hamza d'avoir partagé votre appréciation. Nous espérons vous revoir bientôt. |
| Ilyasse Ilyasse — « Ahsane mou3amala » | Choukran Ilyasse ! Votre mot sur l'accueil nous touche. Marhba bik à nouveau chez Achraf Parfum. |
| Anas Eloued — « Excellent » | Merci Anas pour ce retour, bref et très apprécié. Au plaisir de vous accueillir à nouveau. |
| Nass — « Magnifique service et prix tres accessible » | Merci Nass d'avoir partagé votre expérience du service. Nous sommes heureux que votre visite vous ait plu. À bientôt ! |

## 5. Analytics et garde-fous

Le rapport d'événements GA4 relevé sur **13 novembre–10 décembre** affiche 199 événements et 12 utilisateurs : `view_item` **5**, `add_to_cart` **1**, et aucun `begin_checkout` ni `purchase` ; revenu enregistré **0 MAD**. Le précédent audit, sur **7 novembre–4 décembre**, relevait 1 `add_to_cart` et aucun `view_item`, `begin_checkout` ou `purchase`. Les périodes se chevauchent : on peut constater l'apparition de vues produit, pas calculer une croissance nette de commandes.

Le rapport d'acquisition GA4 sur **14 novembre–11 décembre** affiche 22 sessions : Direct 15, Organic Search 4, Referral 2, AI Assistant 1. Les pages les plus vues du relevé comprennent l'accueil, la collection homme, Silver Elixir, IBRAQ, la boutique et Emerald Soul Diamond. Il s'agit de **vues de pages**, pas d'un rapport de pages d'entrée : l'interface consultée ne permet pas d'attribuer ici un volume d'entrées exact à chaque URL. Le code n'envoie `begin_checkout` qu'à l'entrée dans la commande et `purchase` après confirmation ; les tests locaux confirment le consentement préalable et l'unicité de l'achat. Aucun achat artificiel n'a été créé. L'absence de ces événements dans GA4 ne démontre donc pas, à elle seule, une panne de suivi.

## 6. Validation, mise en ligne et mesures

- Espace libre vérifié avant build : **51 GiB** ; dépendances existantes réutilisées, aucune installation.
- ESLint sans erreur ; **10 tests GA4/e-commerce réussis** ; compilation Next.js réussie.
- Rendu local FR/AR de `/ibraq` : HTTP 200, titres, descriptions, H1, canoniques, alternates et liste structurée vérifiés ; affichage mobile 390 × 844 contrôlé visuellement. Les pages produits, marques et collections citées ci-dessus répondent en 200.
- La branche est prête pour revue et déploiement. Une fois la production actualisée : vérifier le HTML public, inspecter les deux URL IBRAQ dans Search Console, puis demander leur indexation. Merchant Center reste soumis à la vérification d'identité ; aucune action de contournement.

**J+7 après déploiement :** contrôler l'exploration et l'indexation des pages IBRAQ FR/AR, le statut de l'ancienne 5xx, le nombre de requêtes IBRAQ, les impressions et le CTR par requête/page/appareil, et le nombre de clics vers les fiches IBRAQ.

**J+14 :** comparer les fenêtres de 14 jours après/avant déploiement à périodes comparables, notamment « إبراق للعطور », « parfum ibraq femme », `/fr/ibraq`, `/ar/ibraq` et l'accueil ; suivre les sessions Organic Search et les pages d'entrée si le rapport GA4 le permet ; contrôler les événements `view_item` et `add_to_cart`.

**J+28 :** évaluer les clics organiques et le CTR des pages de marque, la part mobile, les URL produits indexées et les requêtes locales Oulfa/Casablanca. Vérifier l'apparition réelle de `begin_checkout` et `purchase` uniquement si des commandes authentiques ont eu lieu ; décider ensuite si une nouvelle modification de titres est justifiée.
