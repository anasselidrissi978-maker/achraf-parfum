# Vérification GA4 avant déploiement

La branche `fix/ga4-tracking` conserve la propriété `G-HWMGS82VCQ`. Elle ne charge
`gtag.js` qu'après acceptation, initialise Consent Mode V2 avec les quatre états
refusés par défaut, puis envoie un `page_view` manuel par changement de chemin.
Les paramètres de recherche, fragments et segments de route libres ne sont pas
transmis. Les fiches produits sont regroupées sous `/parfum/[slug]` dans GA4.

## Réglage du flux GA4 à vérifier

Dans **Admin → Flux de données → flux Web → Mesure améliorée → Vues de page →
Paramètres avancés**, désactiver **Changements de page basés sur les événements
d'historique du navigateur** si l'option est active. Le code définit
`send_page_view: false`, mais Google indique que cela ne désactive pas à lui
seul les vues automatiques liées à l'historique. Sans cette vérification, une
navigation Next.js peut produire deux `page_view`.

## Recette après autorisation de déploiement

Sur la version déployée, dans un navigateur sans bloqueur et avec Tag Assistant
et l'onglet Réseau ouverts :

1. Effacer uniquement le choix `achraf_analytics_consent_v1` et les cookies GA
   du domaine de test. Charger `/fr` : consentement refusé par défaut, aucun
   chargement de `gtag.js` et aucun hit `/g/collect`.
2. Accepter : un chargement de `gtag.js`, un `page_view` pour `/fr`, sans adresse,
   e-mail, numéro de téléphone, recherche ou fragment dans la requête.
3. Naviguer vers `/fr/boutique`, puis une fiche `/fr/parfum/...` : exactement un
   `page_view` par chemin. Répéter en `/ar`.
4. Recharger après accord : un seul `page_view` sur la page chargée.
5. Ouvrir « Choix de confidentialité » dans le pied de page, refuser : état
   `analytics_storage: denied`, cookies GA supprimés, aucun nouveau hit.
6. Recharger après refus : la balise reste non chargée. Réaccepter : la collecte
   reprend une seule fois.

Les tests locaux `npm run test:ga4` vérifient les commandes et leur ordre. Ils
ne prouvent pas la réception d'un hit par Google Analytics ni l'état du réglage
« Mesure améliorée » dans la propriété.
