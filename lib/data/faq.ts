export interface FaqEntry {
  id: string;
  group: string;
  q: string;
  a: string;
}

export const faq: FaqEntry[] = [
  {
    id: "authenticite",
    group: "Nos produits",
    q: "Vos parfums sont-ils authentiques ?",
    a: "Oui. Chaque référence est une création originale des maisons que nous distribuons — RiiFFS, Nusuk, Riviera de Milán, Gulf Orchid et Maison Asrar — achetée directement auprès d'elles ou de leurs distributeurs officiels. Ce ne sont ni des contrefaçons ni des copies : ce sont des parfums de maisons orientales, avec leurs propres flacons, leurs propres noms et leurs propres formules.",
  },
  {
    id: "inspiration",
    group: "Nos produits",
    q: "Que signifie « dans l'esprit de… » sur vos fiches produit ?",
    a: "Cela indique le parfum de créateur dont l'accord principal se rapproche le plus. C'est une référence olfactive destinée à vous orienter, pas une équivalence exacte : les matières premières, la concentration et l'évolution sur peau diffèrent. Nous préférons vous le dire clairement plutôt que de laisser planer un doute.",
  },
  {
    id: "tenue",
    group: "Nos produits",
    q: "Combien de temps tiennent vos parfums ?",
    a: "Entre 6 et 12 heures selon la concentration et votre type de peau. Les extraits de parfum tiennent plus longtemps que les eaux de parfum. Chaque fiche produit indique une note de tenue et de projection mesurée par notre équipe, pas reprise du fournisseur.",
  },
  {
    id: "echantillon",
    group: "Nos produits",
    q: "Puis-je obtenir un échantillon avant d'acheter ?",
    a: "Un échantillon de 2 ml est offert avec chaque commande — vous choisissez lequel au moment du paiement. En boutique à Casablanca, vous pouvez essayer l'intégralité du catalogue sur touche ou sur peau.",
  },
  {
    id: "livraison",
    group: "Livraison",
    q: "Quels sont les délais de livraison ?",
    a: "Expédition sous 24 heures ouvrées depuis Casablanca. Comptez 24 à 48 h pour Casablanca et Rabat, 48 à 72 h pour le reste du Maroc. Vous recevez un numéro de suivi par SMS et WhatsApp dès la prise en charge.",
  },
  {
    id: "frais",
    group: "Livraison",
    q: "Combien coûte la livraison ?",
    a: "35 MAD partout au Maroc, offerte à partir de 500 MAD d'achat. Le retrait en boutique est gratuit et disponible sous 2 heures pendant les horaires d'ouverture.",
  },
  {
    id: "paiement",
    group: "Paiement",
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Paiement à la livraison en espèces, carte bancaire en ligne (CMI — Visa, Mastercard), virement bancaire et paiement en boutique. Le paiement en ligne est sécurisé par 3D Secure ; nous ne stockons aucune donnée bancaire.",
  },
  {
    id: "retours",
    group: "Retours",
    q: "Puis-je retourner un parfum ?",
    a: "Oui, sous 14 jours, à condition que le flacon soit scellé et l'emballage intact. Pour des raisons d'hygiène, un flacon ouvert ne peut être repris — sauf défaut avéré, auquel cas nous le remplaçons ou le remboursons intégralement.",
  },
  {
    id: "echange",
    group: "Retours",
    q: "Et si le parfum ne me plaît pas une fois porté ?",
    a: "Écrivez-nous sur WhatsApp. Nous ne pouvons pas reprendre un flacon entamé, mais nous vous conseillerons pour votre prochain achat et vous accorderons un geste commercial. C'est notre manière de rester honnêtes des deux côtés.",
  },
  {
    id: "conservation",
    group: "Conseils",
    q: "Comment conserver mon parfum ?",
    a: "À l'abri de la lumière directe, de la chaleur et de l'humidité — donc pas dans la salle de bain. Une armoire fermée à température ambiante préserve la composition plusieurs années. Ne transvasez pas le parfum : le contact avec l'air l'oxyde.",
  },
  {
    id: "application",
    group: "Conseils",
    q: "Où vaporiser le parfum pour qu'il tienne ?",
    a: "Sur les points de pulsation — poignets, base du cou, derrière les oreilles, pli du coude — et à 15 cm de la peau. Ne frottez pas les poignets l'un contre l'autre : cela casse les notes de tête. Une peau hydratée retient nettement mieux le parfum.",
  },
  {
    id: "compte",
    group: "Commande",
    q: "Dois-je créer un compte pour commander ?",
    a: "Non, la commande en tant qu'invité est possible. Un compte vous permet toutefois de suivre vos commandes, conserver vos favoris et retrouver vos adresses.",
  },
];

export const faqGroups = [...new Set(faq.map((f) => f.group))];
