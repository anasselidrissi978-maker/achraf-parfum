import raw from "./data/catalog.json";
import { PRICES_PUBLISHED } from "./pricing";
import type { Designer, Family, House, Product } from "./types";

/* ------------------------------------------------------------------
   Source unique de vérité du catalogue.
   Le JSON est généré depuis les visuels & catalogues fournisseurs ;
   cette couche l'expose typé, indexé et mémoïsé.
------------------------------------------------------------------- */

export const products = raw.products as unknown as Product[];

export const houses: House[] = Object.entries(
  raw.houses as unknown as Record<string, Omit<House, "slug">>,
).map(([slug, h]) => ({ ...h, slug }));

export const designers: Designer[] = Object.values(
  raw.designers as unknown as Record<string, Designer>,
).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "fr"));

export const families: Family[] = Object.entries(
  raw.families as unknown as Record<string, { label: string; desc: string }>,
)
  .map(([slug, f]) => ({ slug, ...f }))
  .filter((f) => products.some((p) => p.family === f.slug))
  .sort((a, b) => a.label.localeCompare(b.label, "fr"));

/* ---------------------------- Index ---------------------------- */

const bySlug = new Map(products.map((p) => [p.slug, p]));
const houseBySlug = new Map(houses.map((h) => [h.slug, h]));
const designerBySlug = new Map(designers.map((d) => [d.slug, d]));

export const getProduct = (slug: string) => bySlug.get(slug);
export const getHouse = (slug: string) => houseBySlug.get(slug);
export const getDesigner = (slug: string) => designerBySlug.get(slug);
export const getProducts = (slugs: string[]) =>
  slugs.map((s) => bySlug.get(s)).filter(Boolean) as Product[];

export const productsByHouse = (slug: string) =>
  products.filter((p) => p.house === slug);

export const productsByDesigner = (slug: string) =>
  products.filter((p) => p.inspiredSlug === slug);

export const productsByFamily = (slug: string) =>
  products.filter((p) => p.family === slug);

/* ------------------------- Sélections ------------------------- */

export const bestSellers = products
  .filter((p) => p.isBestSeller)
  .sort((a, b) => b.reviewCount - a.reviewCount);

export const newArrivals = products
  .filter((p) => p.isNew && p.status !== "soon")
  .sort((a, b) => b.rating - a.rating);

export const onSale = products
  .filter((p) => p.compareAt !== null)
  .sort((a, b) => discountPct(b) - discountPct(a));

export const comingSoon = products.filter((p) => p.status === "soon");

export const lastPieces = products.filter(
  (p) => p.status === "low" && p.compareAt === null,
);

/**
 * Remise en pourcentage.
 *
 * Renvoie 0 tant que les tarifs ne sont pas publiés (`lib/pricing`) : un
 * pourcentage calculé sur des prix provisoires reste une affirmation de prix.
 * Tous les badges du site étant conditionnés à `> 0`, ils disparaissent seuls.
 */
export function discountPct(p: Product) {
  if (!PRICES_PUBLISHED || !p.compareAt) return 0;
  return Math.round((1 - p.price / p.compareAt) * 100);
}

/* ------------------------ Collections ------------------------- */

export interface Collection {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  longDescription: string;
  filter: (p: Product) => boolean;
  cover?: string;
  tone: string;
}

export const collections: Collection[] = [
  {
    slug: "homme",
    title: "Collection Homme",
    kicker: "Pour lui",
    description: "Bois, épices et fraîcheurs affirmées.",
    longDescription:
      "Des compositions pensées pour l'homme qui n'a pas besoin d'élever la voix : des boisés nets, des aromatiques lumineux, des ambres qui s'installent au creux du soir.",
    filter: (p) => p.gender === "homme",
    tone: "#1b3040",
  },
  {
    slug: "femme",
    title: "Collection Femme",
    kicker: "Pour elle",
    description: "Florales, gourmandes, chyprées.",
    longDescription:
      "Du bouquet le plus lumineux à la gourmandise la plus enveloppante — une sélection qui refuse l'évidence et cherche toujours le détail qui fait la différence.",
    filter: (p) => p.gender === "femme",
    tone: "#6a3b46",
  },
  {
    slug: "unisexe",
    title: "Collection Unisexe",
    kicker: "Pour tous",
    description: "Des signatures qui échappent aux catégories.",
    longDescription:
      "Les plus belles compositions ne demandent pas votre genre. Ambres, oud, gourmands boisés : ces parfums se portent, tout simplement.",
    filter: (p) => p.gender === "mixte",
    tone: "#3c4139",
  },
  {
    slug: "orientale",
    title: "Collection Orientale",
    kicker: "L'héritage du Golfe",
    description: "Oud, ambre, encens, rose de Taïf.",
    longDescription:
      "Le cœur de notre maison. Des matières que l'on respecte : l'oud fumé, l'ambre gris, l'encens des grandes occasions, la rose que l'on distille depuis mille ans.",
    filter: (p) =>
      ["oud-boisee", "ambree-oud", "boisee-orientale", "ambree-boisee", "ambree-safranee"].includes(
        p.family,
      ),
    tone: "#3a2416",
  },
  {
    slug: "niche",
    title: "Collection Niche",
    kicker: "Rareté",
    description: "Les interprétations les plus pointues du catalogue.",
    longDescription:
      "Pour les nez avertis : les compositions les plus complexes, celles dont on parle sur les forums, celles qui font tourner les têtes sans que personne ne devine.",
    filter: (p) => p.concentration === "extrait" && p.intensity >= 8,
    tone: "#26202c",
  },
  {
    slug: "luxe",
    title: "Collection Luxe",
    kicker: "Le grand jeu",
    description: "Extraits de parfum, tenue exceptionnelle.",
    longDescription:
      "Concentrations les plus hautes, sillages les plus longs, flacons les plus travaillés. Ce que l'on offre, ce que l'on garde.",
    filter: (p) => p.concentration === "extrait",
    tone: "#3d3222",
  },
  {
    slug: "ete",
    title: "Collection Été",
    kicker: "Saison claire",
    description: "Agrumes, marines, florales solaires.",
    longDescription:
      "Quand la lumière écrase tout, il faut des parfums qui respirent. Fraîcheurs zestées, notes marines, fleurs blanches sous le soleil.",
    filter: (p) => p.seasons.includes("Été"),
    tone: "#2b5a63",
  },
  {
    slug: "hiver",
    title: "Collection Hiver",
    kicker: "Saison sombre",
    description: "Ambres, bois, gourmands enveloppants.",
    longDescription:
      "Le froid appelle la chaleur. Ambres résineux, bois fumés, vanilles épaisses : les parfums que l'on porte comme un manteau.",
    filter: (p) => p.seasons.includes("Hiver"),
    tone: "#2a3538",
  },
];

export const getCollection = (slug: string) =>
  collections.find((c) => c.slug === slug);

export const collectionProducts = (c: Collection) => products.filter(c.filter);

/* -------------------- Produits similaires -------------------- */

export function relatedProducts(p: Product, limit = 4): Product[] {
  const score = (o: Product) => {
    let s = 0;
    if (o.family === p.family) s += 5;
    if (o.family.split("-")[0] === p.family.split("-")[0]) s += 2;
    if (o.gender === p.gender) s += 2;
    if (o.house === p.house) s += 1;
    if (o.inspiredSlug && o.inspiredSlug === p.inspiredSlug) s += 4;
    s += o.rating - 4;
    return s;
  };
  return products
    .filter((o) => o.slug !== p.slug && o.status !== "soon")
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

/** Vente croisée : familles complémentaires, pas concurrentes. */
export function crossSell(p: Product, limit = 3): Product[] {
  const root = p.family.split("-")[0];
  const complement: Record<string, string[]> = {
    ambree: ["florale", "aquatique", "aromatique"],
    boisee: ["gourmande", "florale"],
    florale: ["ambree", "gourmande", "boisee"],
    gourmande: ["boisee", "aromatique"],
    aquatique: ["ambree", "epicee"],
    aromatique: ["ambree", "oud"],
    chypre: ["gourmande", "oud"],
    oud: ["florale", "aquatique"],
    epicee: ["florale", "aquatique"],
    fruitee: ["boisee", "oud"],
    musquee: ["ambree", "oud"],
    poudree: ["boisee", "ambree"],
  };
  const wanted = complement[root] ?? [];
  return products
    .filter(
      (o) =>
        o.slug !== p.slug &&
        o.status !== "soon" &&
        wanted.includes(o.family.split("-")[0]),
    )
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

/** Montée en gamme : même univers, concentration supérieure. */
export function upSell(p: Product): Product | undefined {
  return products
    .filter(
      (o) =>
        o.slug !== p.slug &&
        o.price > p.price &&
        o.status === "in" &&
        (o.family === p.family || o.house === p.house),
    )
    .sort((a, b) => a.price - b.price)[0];
}
