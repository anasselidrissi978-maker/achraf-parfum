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

export const CONTACT = {
  phone: "+212 6 12 34 56 78",
  phoneHref: "tel:+212612345678",
  whatsapp: "https://wa.me/212612345678",
  email: "contact@achrafparfum.ma",
  address: "12, rue Ibn Sina · Quartier Gauthier · Casablanca 20250",
  hours: "Lundi – Samedi · 10h – 20h",
  instagram: "https://instagram.com/achrafparfum",
  tiktok: "https://tiktok.com/@achrafparfum",
  facebook: "https://facebook.com/achrafparfum",
};

export const SITE = {
  name: "Achraf Parfum",
  tagline: "Votre parfum, la couronne de votre élégance",
  url: "https://achrafparfum.ma",
  description:
    "Maison de parfums à Casablanca. Sélection de fragrances orientales de haute tenue — RiiFFS, Nusuk, Riviera de Milán, Gulf Orchid, Maison Asrar. Livraison partout au Maroc.",
  freeShippingFrom: 500,
  shippingFlat: 35,
};
