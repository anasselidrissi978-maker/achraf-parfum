# SEO technique — phase 1

## Constats vérifiés avant modification

- Les fiches [Emerald Soul Diamond](https://www.achrafparfum.ma/fr/parfum/emerald-soul-diamond) et [Musk Cardamom](https://www.achrafparfum.ma/fr/parfum/musk-cardamom) renvoyaient un titre avec deux fois « Achraf Parfum » en FR et en AR. La version AR reprenait aussi la métadescription française.
- Le canonical de chaque version pointait vers elle-même et les trois alternates `fr`, `ar` et `x-default` étaient présents. Ils restent en place.
- Le sitemap en ligne contenait 306 URL, dont les deux produits, et déclarait un `lastmod` sur chacune. Le code utilisait la date de la requête pour toutes les pages sauf les articles, ce qui ne représentait pas une modification réelle du contenu.
- `robots.txt` déclarait le sitemap et empêchait l'exploration des chemins de panier, compte, commande, favoris, comparateur, administration et API. Aucune correction n'était nécessaire pour les routes publiques auditées.
- La migration de normalisation du catalogue laisse intentionnellement la description et les notes de Musk Cardamom vides : les anciens champs décrivaient un autre parfum. La fiche conserve uniquement les faits disponibles (nom, marque, genre, contenance, livraison).
- Les avertissements `review` et `aggregateRating` d'Emerald Soul Diamond sont facultatifs. Aucun avis ou score n'est créé.

## Corrections de cette branche

- Titre produit final unique, avec marque, contenance si renseignée et intention d'achat au Maroc. Les titres SEO saisis dans le catalogue sont conservés côté FR, mais le suffixe du site est dédoublonné. L'objet `title.absolute` évite que le modèle global ne rajoute le nom du site. Les titres et descriptions AR utilisent des textes arabes ou un repli limité aux faits connus.
- La description visible, la métadescription de repli et le schéma `Product` s'appuient sur les mêmes données fiables. Si le catalogue n'a pas de texte éditorial, la fiche affiche un résumé factuel, sans notes ni caractéristiques inventées.
- `Product`, `Brand` et `Offer` restent conditionnés aux données réelles. Une indisponibilité n'est plus déclarée comme précommande. Un `BreadcrumbList` reflète le fil d'Ariane affiché. L'ancien schéma FAQ, dont le texte ne correspondait pas exactement au contenu visible, est retiré.
- Les produits de la même marque sont proposés avant les autres produits similaires, et un lien explicite mène à la sélection de la marque.
- Les pages Promotions et Coffrets, actuellement sans offre, passent en `noindex` et sortent du sitemap. Les dates `lastmod` ne sont plus publiées pour les pages sans date de modification fiable ; les dates éditoriales des articles sont conservées.

## Points de validation après publication

- Vérifier le HTML de `/fr/parfum/emerald-soul-diamond`, `/ar/parfum/emerald-soul-diamond` et `/fr/parfum/musk-cardamom` : titre unique, description, canonical, hreflang, `Product`, `Offer`, `Brand`, `BreadcrumbList` et liens visibles.
- Contrôler dans Search Console l'indexation et les éventuelles erreurs serveur avec les rapports récents. Une URL présente dans le sitemap ou admissible à l'indexation n'est pas garantie d'être indexée.
- Les métadonnées des autres pages AR et les traductions de certaines valeurs catalogue doivent être revues avec du contenu validé. La PR brouillon #2 traite séparément la pagination et le maillage des listes catalogue ; elle n'est pas fusionnée dans cette branche.
