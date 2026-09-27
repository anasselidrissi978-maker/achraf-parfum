import type { Gender, Product } from "./types";

/* ------------------------------------------------------------------
   Modèle parfum — normalisation centralisée.

   Toutes les valeurs brutes (base Supabase, import Excel, formulaire
   admin) passent par ces fonctions avant d'atteindre la boutique. Règle
   absolue : une valeur inconnue ou illisible devient `null` / vide,
   jamais une valeur devinée.

   Module sans dépendance d'exécution : il est aussi chargé tel quel par
   `scripts/audit-catalog.ts` (Node, suppression native des types).
------------------------------------------------------------------- */

/** Code stocké en base (contrainte CHECK historique). */
export type DbGender = "homme" | "femme" | "unisexe";

const fold = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");

/* ------------------------------ Genre ------------------------------ */

const GENDER_ALIASES: Record<Gender, string[]> = {
  homme: ["homme", "hommes", "h", "men", "man", "male", "masculin", "pour homme", "pour lui"],
  femme: ["femme", "femmes", "f", "women", "woman", "female", "feminin", "pour femme", "pour elle"],
  mixte: [
    "mixte", "mix", "unisexe", "unisex", "u", "homme/femme", "femme/homme", "homme femme",
    "femme homme", "h/f", "f/h", "homme et femme", "femme et homme", "pour tous",
  ],
};

/** Convertit toute variante connue vers `homme | femme | mixte`, sinon `null`. */
export function normalizeGender(value: string | null | undefined): Gender | null {
  if (!value) return null;
  const v = fold(value);
  for (const gender of Object.keys(GENDER_ALIASES) as Gender[]) {
    if (GENDER_ALIASES[gender].includes(v)) return gender;
  }
  return null;
}

/** Genre boutique → code base. */
export const toDbGender = (gender: Gender): DbGender => (gender === "mixte" ? "unisexe" : gender);

export const GENDER_LABELS: Record<Gender, { fr: string; ar: string }> = {
  homme: { fr: "Homme", ar: "للرجل" },
  femme: { fr: "Femme", ar: "للمرأة" },
  mixte: { fr: "Mixte", ar: "للجنسين" },
};

/** Termes de recherche d'un genre (« unisexe » trouve les parfums mixtes). */
export const genderSearchTerms = (gender: Gender) =>
  gender === "mixte" ? ["mixte", "unisexe", "unisex"] : gender === "homme" ? ["homme", "masculin"] : ["femme", "féminin"];

/* -------------------------- Concentration -------------------------- */

export const CONCENTRATIONS = [
  { code: "extrait", label: "Extrait de Parfum", aliases: ["extrait", "extrait de parfum", "parfum extrait", "extrait parfum"] },
  { code: "edp", label: "Eau de Parfum", aliases: ["edp", "eau de parfum"] },
  { code: "edt", label: "Eau de Toilette", aliases: ["edt", "eau de toilette"] },
  { code: "edc", label: "Eau de Cologne", aliases: ["edc", "eau de cologne"] },
] as const;

export type ConcentrationCode = (typeof CONCENTRATIONS)[number]["code"];

/**
 * Reconnaît une concentration réelle. Une durée de tenue saisie par erreur
 * dans ce champ (« 8 h », « 3 jours ») n'est PAS une concentration : `null`.
 */
export function normalizeConcentration(value: string | null | undefined) {
  if (!value) return null;
  const v = fold(value);
  return CONCENTRATIONS.find((c) => (c.aliases as readonly string[]).includes(v)) ?? null;
}

/** « 8 h », « 12 heures », « 3 jours » : durée de tenue, pas une concentration. */
export const looksLikeLongevity = (value: string | null | undefined) =>
  Boolean(value && /^\d+([.,]\d+)?\s*(h|hr?s?|heures?|jours?|j)\.?$/i.test(value.trim()));

/**
 * Valeur à enregistrer : libellé canonique si reconnu, texte libre sinon
 * (« Parfum », « Elixir »…), `null` pour une durée de tenue saisie ici.
 */
export function cleanConcentration(value: string | null | undefined) {
  const v = cleanText(value);
  if (!v || looksLikeLongevity(v)) return null;
  return normalizeConcentration(v)?.label ?? v;
}

/* ------------------------------ Notes ------------------------------ */

// Emoji, puces et séparateurs utilisés dans les saisies du catalogue.
const NOTE_SEPARATORS = /[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}️‍•·;,\n|]+|\s{2,}/u;
const NOTE_PREFIX = /^notes?\s+de\s+(t[eê]te|c(œ|oe|o)ur|fond)\s*:\s*/i;

const capitalize = (value: string) => value.charAt(0).toLocaleUpperCase("fr") + value.slice(1);

/**
 * Découpe une liste de notes saisie d'un bloc (« 🍊 Pamplemousse 🌸 Poivre
 * rose », « • Musc • Ambre », « Cèdre  Patchouli ») en notes individuelles.
 * Rien n'est ajouté : seules les matières déjà présentes sont conservées.
 */
export function normalizeNotes(values: readonly (string | null | undefined)[] | null | undefined): string[] {
  const parts = (values ?? []).flatMap((raw) => (raw ?? "").split(NOTE_SEPARATORS));

  // Une virgule entre parenthèses (« Cassis (fruité, juteux) ») ne sépare pas deux notes.
  const merged: string[] = [];
  let depth = 0;
  for (const part of parts) {
    if (depth > 0 && merged.length) merged[merged.length - 1] += `, ${part.trim()}`;
    else merged.push(part);
    depth += (part.match(/\(/g)?.length ?? 0) - (part.match(/\)/g)?.length ?? 0);
    if (depth < 0) depth = 0;
  }

  const out: string[] = [];
  const seen = new Set<string>();
  for (const part of merged) {
    const note = part.replace(NOTE_PREFIX, "").replace(/\s+/g, " ").replace(/[\s.]+$/, "").trim();
    if (!note) continue;
    const key = fold(note);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(capitalize(note));
  }
  return out;
}

/* ----------------------------- Famille ----------------------------- */

/**
 * Mots-clés d'une famille (« Orientale boisée » → Orientale, Boisée).
 * Un parfum apparaît sous chacune de ses facettes dans le filtre.
 */
export const familyTags = (family: string | null | undefined) =>
  (family ?? "")
    .split(/[\s,/]+/)
    .map((word) => word.trim())
    .filter((word) => word.length > 2)
    .map(capitalize);

/* ------------------------------- Texte ------------------------------ */

export const cleanText = (value: string | null | undefined) => {
  const v = (value ?? "").replace(/\s+/g, " ").trim();
  return v || null;
};

/* ------------------------------ Prix -------------------------------- */

/** Un prix à 0 signifie « non renseigné », jamais « gratuit ». */
export const hasPrice = (p: Pick<Product, "price">) => Number.isFinite(p.price) && p.price > 0;

/* ------------------------- Ligne descriptive ------------------------ */

/** « Eau de Parfum · 100 ml » — uniquement avec les informations connues. */
export const specLine = (p: Pick<Product, "concentrationLabel" | "size">, extra: (string | null | undefined)[] = []) =>
  [...extra, p.concentrationLabel, p.size ? `${p.size} ml` : null].filter(Boolean).join(" · ");

/* --------------------------- Complétude ----------------------------- */

export type CompletenessInput = {
  brand: string | null;
  gender: Gender | null;
  price: number;
  image: string | null;
  concentration: string | null;
  volumeMl: number | null;
  olfactoryFamily: string | null;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  description: string | null;
};

export const ESSENTIAL_FIELDS = ["marque", "genre", "prix", "image"] as const;
export const DETAIL_FIELDS = [
  "concentration", "contenance", "famille olfactive", "notes de tête", "notes de cœur", "notes de fond", "description",
] as const;

export function completeness(p: CompletenessInput) {
  const missingEssential = [
    !p.brand && "marque",
    !p.gender && "genre",
    !(p.price > 0) && "prix",
    !p.image && "image",
  ].filter(Boolean) as string[];
  const missingDetails = [
    !p.concentration && "concentration",
    !p.volumeMl && "contenance",
    !p.olfactoryFamily && "famille olfactive",
    !p.topNotes.length && "notes de tête",
    !p.heartNotes.length && "notes de cœur",
    !p.baseNotes.length && "notes de fond",
    !p.description && "description",
  ].filter(Boolean) as string[];
  return { missingEssential, missingDetails, complete: !missingEssential.length && !missingDetails.length };
}
