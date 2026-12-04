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
  { label: "Parfums homme", href: "/collections/homme" },
  { label: "Parfums femme", href: "/collections/femme" },
  { label: "Parfums mixtes", href: "/collections/unisexe" },
  { label: "Nos marques", href: "/maisons" },
  { label: "IBRAQ", href: "/ibraq" },
];

export const footerNav: NavColumn[] = [
  {
    title: "Boutique",
    links: [
      { label: "Tous les parfums", href: "/boutique" },
      { label: "Parfums homme", href: "/collections/homme" },
      { label: "Parfums femme", href: "/collections/femme" },
      { label: "Parfums mixtes", href: "/collections/unisexe" },
      { label: "Nos marques", href: "/maisons" },
    ],
  },
  {
    title: "Découvrir",
    links: [
      { label: "IBRAQ", href: "/ibraq" },
      { label: "Guides parfum", href: "/journal" },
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
      { label: "Politique de livraison", href: "/politiques/livraison" },
      { label: "Politique de retour", href: "/politiques/retours" },
      { label: "Remboursements", href: "/politiques/remboursements" },
      { label: "Moyens de paiement", href: "/politiques/paiement" },
      { label: "Garantie et authenticité", href: "/politiques/authenticite" },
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

  addressLines: ["19/3, Lotissement Essafa", "Oulfa, Casablanca 20260"],
  address: "19/3, Lotissement Essafa, Oulfa, Casablanca 20260",
  city: "Casablanca",
  district: "Oulfa",
  landmark: "Lotissement Essafa",
  postalCode: "20260",
  googleReviewUrl: "https://g.page/r/Cf2uKzKFmGiMEAE/review",
  googlePlaceId: "ChIJD8be9YYtpg0R_a4rMoWYaIw",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Achraf+Parfum&query_place_id=ChIJD8be9YYtpg0R_a4rMoWYaIw",

  hours: "Tous les jours · 10h30 – 23h00",
  hoursShort: "10h30 – 23h00",
  /** Format schema.org — sept jours sur sept. */
  openingHours: "Mo-Su 10:30-23:00",

  instagram: "https://www.instagram.com/achraf_parfum7/",
  tiktok: "https://www.tiktok.com/@achraf.parfum.7",
  facebook: "https://web.facebook.com/people/Achraf-Perfum/pfbid0yJw3rTLsEja2C8mVt6ifnarxfS8L56k7bSGFFUhYF55D6AivzhMJa2hcZ9hLQPtCl/",
};

export const SITE = {
  name: "Achraf Parfum",
  tagline: "Votre parfum, la couronne de votre élégance",
  url: "https://www.achrafparfum.ma",
  description:
    "Découvrez Achraf Parfum, parfumerie multimarque à Casablanca. Parfums homme, femme et mixtes disponibles au Maroc.",
  freeShippingFrom: 500,
  shippingFlat: 35,
};
