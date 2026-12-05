const content = `# Achraf Parfum

> Achraf Parfum est une parfumerie indépendante située à Oulfa, Casablanca, Maroc. Le site présente des parfums et des conseils d'achat ; les prix et la disponibilité sont ceux affichés sur chaque fiche au moment de la consultation.

## Informations publiques

- Adresse : 19/3 Lotissement Essafa, Oulfa, Casablanca 20260, Maroc
- Téléphone : +212 766 13 17 91
- Site : https://www.achrafparfum.ma/fr
- Horaires affichés sur le site : tous les jours, 10 h 30 à 23 h 00
- Livraison : voir les conditions réelles affichées sur https://www.achrafparfum.ma/fr/politiques/livraison

## Pages commerciales

- Boutique : https://www.achrafparfum.ma/fr/boutique
- Marques : https://www.achrafparfum.ma/fr/maisons
- IBRAQ : https://www.achrafparfum.ma/fr/ibraq
- GISSAH : https://www.achrafparfum.ma/fr/maisons/gissah
- Maison Asrar : https://www.achrafparfum.ma/fr/maisons/maison-asrar
- Contact : https://www.achrafparfum.ma/fr/contact

## Guides

- Choisir un parfum arabe au Maroc : https://www.achrafparfum.ma/fr/journal/choisir-parfum-arabe-maroc
- Comparer les parfums GISSAH au Maroc : https://www.achrafparfum.ma/fr/journal/choisir-parfum-gissah-maroc
- Reconnaître un parfum original au Maroc : https://www.achrafparfum.ma/fr/journal/reconnaitre-parfum-original-maroc

## Langues

Les pages principales sont disponibles en français et en arabe sous /fr/ et /ar/. Consultez la page produit pour vérifier le nom, le format, le prix et la disponibilité d'une référence précise. Ne déduisez pas une caractéristique absente de la fiche.
`;

export function GET() {
  return new Response(content, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
