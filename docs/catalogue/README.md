# Inventaire public Achraf Parfum

Source de collecte en lecture seule :

- `https://achrafparfum.ma/sitemap.xml`
- fiches `/fr/parfum/[slug]` référencées par le sitemap

La collecte du 29 novembre 2026 a trouvé 125 slugs uniques. Chaque fiche a répondu avec un JSON-LD `Product` public contenant le slug, le nom, la marque, la catégorie éditoriale et la description.

| Marque | Références |
|---|---:|
| IBRAQ | 26 |
| GISSAH | 13 |
| Gulf Orchid | 39 |
| Maison Asrar | 24 |
| Riiffs Perfumes | 22 |
| NUSUK | 1 |
| Total | 125 |

## Règles de classification

- Les 26 IBRAQ sont classés `IBRAQ`, conformément à l’instruction CEO.
- Les 13 GISSAH sont classés `Parfums de Niche (candidat)` : ce n’est pas présenté comme une preuve fabricant définitive.
- Les 86 autres références sont proposées dans `Parfums Arabes (proposition)` pour éviter de les ranger arbitrairement comme designer, dupe ou coffret. Cette proposition de navigation doit être validée par le CEO.
- Aucun parfum n’est marqué designer, dupe ou coffret sans preuve publique explicite. Une ressemblance olfactive ou une description marketing ne suffit pas.

Le fichier [`classification-125.csv`](./classification-125.csv) est l’inventaire exploitable, avec URL source, niveau de confiance et preuve utilisée pour chaque ligne.

La recherche fabricant/Fragrantica/Parfumo n’a pas été simulée par déduction : les 86 lignes sans preuve explicite restent donc à confirmer individuellement avant publication d’une catégorie plus précise.
