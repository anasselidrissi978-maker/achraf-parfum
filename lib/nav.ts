export interface NavLink {
  label: string;
  href: string;
  hint?: string;
}

export interface NavColumn {
  title: string;
  links: NavLink[];
  viewAll?: NavLink;
}

export interface NavItem {
  label: string;
  href: string;
  columns?: NavColumn[];
  feature?: { title: string; text: string; href: string; cta: string; image: string };
}

export const primaryNav: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Boutique", href: "/boutique" },
  { label: "Parfums Designer", href: "/boutique?inspiration=1" },
  { label: "Parfums de Niche", href: "/collections/niche" },
  { label: "Dupes Original", href: "/collections/orientale" },
  { label: "Coffrets", href: "/coffrets" },
  { label: "IBRAQ", href: "/ibraq" },
];

export const footerNav: NavColumn[] = [
  {
    title: "Boutique",
    links: [
      { label: "Tous les parfums", href: "/boutique" },
      { label: "Parfums Designer", href: "/boutique?inspiration=1" },
      { label: "Parfums de Niche", href: "/collections/niche" },
      { label: "Dupes Original", href: "/collections/orientale" },
      { label: "Coffrets", href: "/coffrets" },
    ],
  },
  {
    title: "Découvrir",
    links: [
      { label: "IBRAQ", href: "/ibraq" },
    ],
  },
  {
    title: "Maison",
    links: [
      { label: "À propos", href: "/a-propos" },
      { label: "Nous contacter", href: "/contact" },
      { label: "Questions fréquentes", href: "/faq" },
      { label: "Mon compte", href: "/compte" },
      { label: "Mes favoris", href: "/favoris" },
    ],
  },
  {
    title: "Informations",
    links: [
      { label: "Livraison & délais", href: "/faq#livraison" },
      { label: "Retours & échanges", href: "/faq#retours" },
      { label: "Paiement sécurisé", href: "/faq#paiement" },
      { label: "Conditions générales", href: "/mentions-legales" },
      { label: "Confidentialité", href: "/mentions-legales#confidentialite" },
    ],
  },
];

/* ------------------------------------------------------------------
   Coordonnées de la maison — informations officielles du client.
   Source unique : ne jamais réécrire un numéro ou une adresse en dur
   dans un composant, tout passe par cet objet.
------------------------------------------------------------------- */

export const CONTACT = {
  phone: "+212 766 13 17 91",
  phoneHref: "tel:+212766131791",
  /** Numéro au format international sans séparateur — liens wa.me. */
  whatsappNumber: "212766131791",
  whatsapp: "https://wa.me/212766131791",
  email: "achraf.parfum7@gmail.com",
  emailHref: "mailto:achraf.parfum7@gmail.com",

  /** Adresse en trois lignes — le GPS exact reste à confirmer. */
  addressLines: ["Casablanca", "Oulfa", "À côté de Cucina Napoli"],
  address: "Casablanca · Oulfa · À côté de Cucina Napoli",
  city: "Casablanca",
  district: "Oulfa",
  landmark: "À côté de Cucina Napoli",
  /** Recherche Maps sur le nom + repère : à remplacer par le lien du point GPS. */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Achraf+Parfum+Oulfa+Casablanca",

  hours: "Tous les jours · 10h30 – 23h00",
  hoursShort: "10h30 – 23h00",
  /** Format schema.org — sept jours sur sept. */
  openingHours: "Mo-Su 10:30-23:00",

  instagram: "https://instagram.com/achrafparfum",
  tiktok: "https://tiktok.com/@achrafparfum",
  facebook: "https://facebook.com/achrafparfum",
};

export const SITE = {
  name: "Achraf Parfum",
  tagline: "Votre parfum, la couronne de votre élégance",
  url: "https://www.achrafparfum.ma",
  description:
    "Découvrez Achraf Parfum, votre boutique de parfums au Maroc. Parfums homme, femme, designer, de niche, dupes originales et collections IBRAQ. Livraison partout au Maroc.",
  freeShippingFrom: 500,
  shippingFlat: 35,
};
