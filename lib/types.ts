export type Gender = "homme" | "femme" | "mixte";
export type Status = "in" | "low" | "soon";
/** Code de concentration (`edp`, `extrait`…) ou "" si non renseignée. */
export type Concentration = string;

export interface Notes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface ProductImages {
  card: string;
  hero: string;
  compare: string;
}

export interface Product {
  id?: string;
  slug: string;
  name: string;
  house: string;
  brandName: string;
  category: string;
  categoryLabel: string;
  inspiredBy: string | null;
  inspiredHouse: string | null;
  inspiredSlug: string | null;
  gender: Gender;
  /** Slug de la famille olfactive, "" si non renseignée. */
  family: string;
  /** Libellé tel que saisi (« Orientale boisée »), "" si non renseigné. */
  familyLabel: string;
  /** Facettes de la famille pour le filtre (« Orientale », « Boisée »). */
  familyTags: string[];
  familyDesc: string;
  notes: Notes;
  concentration: Concentration;
  /** « Eau de Parfum », « Extrait de Parfum »… ou "" si non renseignée. */
  concentrationLabel: string;
  /** Contenance en ml, 0 si non renseignée. */
  size: number;
  /** Prix en MAD, 0 si non renseigné (jamais affiché comme « 0 MAD »). */
  price: number;
  compareAt: number | null;
  rating: number;
  reviewCount: number;
  stock: number;
  status: Status;
  seasons: string[];
  occasions: string[];
  intensity: number;
  longevity: number;
  sillage: number;
  colors: string[];
  isNew: boolean;
  isBestSeller: boolean;
  images: ProductImages;
  gallery: string[];
  description: string;
  descriptionAr: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface Ambience {
  bg: string;
  surface: string;
  fg: string;
  accent: string;
  accentSoft: string;
  dark: boolean;
}

export interface House {
  slug: string;
  name: string;
  origin: string;
  founded: string;
  tagline: string;
  short: string;
  story: string;
  signature: string;
  ambience: Ambience;
  hero: string | null;
}

export interface Designer {
  slug: string;
  name: string;
  count: number;
  products: string[];
}

export interface Family {
  slug: string;
  label: string;
  desc: string;
}

export interface CartLine {
  slug: string;
  qty: number;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}
