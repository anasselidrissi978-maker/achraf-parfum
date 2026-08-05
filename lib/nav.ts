import { collections, designers, families, houses } from "./catalog";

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
  {
    label: "Parfums",
    href: "/boutique",
    columns: [
      {
        title: "Par genre",
        links: [
          { label: "Pour Homme", href: "/collections/homme" },
          { label: "Pour Femme", href: "/collections/femme" },
          { label: "Unisexe", href: "/collections/unisexe" },
        ],
      },
      {
        title: "Par univers",
        links: collections
          .filter((c) => !["homme", "femme", "unisexe"].includes(c.slug))
          .map((c) => ({ label: c.title.replace("Collection ", ""), href: `/collections/${c.slug}` })),
      },
      {
        title: "Par famille",
        links: families.slice(0, 8).map((f) => ({
          label: f.label,
          href: `/boutique?famille=${f.slug}`,
        })),
        viewAll: { label: "Toutes les familles", href: "/boutique" },
      },
    ],
    feature: {
      title: "Le Quiz Olfactif",
      text: "Six questions pour trouver le parfum qui vous ressemble.",
      href: "/quiz",
      cta: "Commencer",
      image: "/img/editorial/riiffs-creation.jpg",
    },
  },
  {
    label: "Maisons",
    href: "/maisons",
    columns: [
      {
        title: "Nos maisons",
        links: houses.map((h) => ({ label: h.name, href: `/maisons/${h.slug}`, hint: h.origin })),
        viewAll: { label: "Découvrir toutes les maisons", href: "/maisons" },
      },
    ],
  },
  {
    label: "Inspirations",
    href: "/inspirations",
    columns: [
      {
        title: "Marques de créateurs",
        links: designers.slice(0, 9).map((d) => ({
          label: d.name,
          href: `/inspirations/${d.slug}`,
          hint: `${d.count} parfum${d.count > 1 ? "s" : ""}`,
        })),
      },
      {
        title: "Suite",
        links: designers.slice(9, 18).map((d) => ({
          label: d.name,
          href: `/inspirations/${d.slug}`,
          hint: `${d.count} parfum${d.count > 1 ? "s" : ""}`,
        })),
        viewAll: { label: "Voir les 33 marques", href: "/inspirations" },
      },
    ],
    feature: {
      title: "Trouver l'équivalence",
      text: "Vous aimez un parfum de créateur ? Découvrez son interprétation par nos maisons.",
      href: "/inspirations",
      cta: "Explorer",
      image: "/img/editorial/nusuk-notes.jpg",
    },
  },
  { label: "Coffrets", href: "/coffrets" },
  { label: "Nouveautés", href: "/nouveautes" },
  { label: "Promotions", href: "/promotions" },
  { label: "Bientôt", href: "/bientot-disponible" },
  { label: "Journal", href: "/journal" },
];

export const footerNav: NavColumn[] = [
  {
    title: "Boutique",
    links: [
      { label: "Tous les parfums", href: "/boutique" },
      { label: "Nouveautés", href: "/nouveautes" },
      { label: "Meilleures ventes", href: "/boutique?tri=populaire" },
      { label: "Promotions", href: "/promotions" },
      { label: "Bientôt disponible", href: "/bientot-disponible" },
      { label: "Coffrets cadeaux", href: "/coffrets" },
    ],
  },
  {
    title: "Découvrir",
    links: [
      { label: "Nos maisons", href: "/maisons" },
      { label: "Les inspirations", href: "/inspirations" },
      { label: "Le quiz olfactif", href: "/quiz" },
      { label: "Journal du parfum", href: "/journal" },
      { label: "Comparateur", href: "/comparateur" },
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

/** Modes de règlement proposés. Interface uniquement — rien n'est connecté. */
export const PAYMENT_METHODS = ["cod", "stripe", "pickup"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export const SITE = {
  name: "Achraf Parfum",
  tagline: "Votre parfum, la couronne de votre élégance",
  url: "https://achrafparfum.ma",
  description:
    "Maison de parfums à Casablanca. Sélection de fragrances orientales de haute tenue — RiiFFS, Nusuk, Riviera de Milán, Gulf Orchid, Maison Asrar. Livraison partout au Maroc.",
  freeShippingFrom: 500,
  shippingFlat: 35,
};
