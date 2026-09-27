import { genderSearchTerms } from "./perfume";
import type { Product } from "./types";

/**
 * Normalise une saisie pour la recherche : casse, accents, ponctuation et
 * espaces n'ont plus d'incidence. Les lettres non latines restent conservées.
 */
export function normalizeSearchText(value: string) {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("fr")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

const compact = (value: string) => value.replace(/\s+/g, "");

// Tolère les graphies commerciales qui doublent une lettre sans maintenir de
// liste d'alias propre à une marque.
const collapseRepeatedLetters = (value: string) =>
  value.replace(/(\p{L})\1+/gu, "$1");

function containsTerm(haystack: string, term: string) {
  if (haystack.includes(term) || compact(haystack).includes(compact(term))) {
    return true;
  }

  const relaxedHaystack = collapseRepeatedLetters(haystack);
  const relaxedTerm = collapseRepeatedLetters(term);
  return relaxedHaystack.includes(relaxedTerm) ||
    compact(relaxedHaystack).includes(compact(relaxedTerm));
}

export function matchesSearchFields(fields: Array<string | null | undefined>, query: string) {
  const needle = normalizeSearchText(query);
  if (!needle) return true;

  const haystack = normalizeSearchText(fields.filter(Boolean).join(" "));
  return needle.split(" ").every((term) => containsTerm(haystack, term));
}

export function productSearchFields(product: Product) {
  return [
    product.name,
    product.slug,
    product.brandName,
    product.house,
    product.categoryLabel,
    product.category,
    product.familyLabel,
    product.family,
    ...genderSearchTerms(product.gender),
    ...product.familyTags,
    product.inspiredBy,
    product.inspiredHouse,
    product.inspiredSlug,
    product.concentrationLabel,
    product.concentration,
    ...product.notes.top,
    ...product.notes.heart,
    ...product.notes.base,
    ...product.seasons,
  ];
}

export function matchesProductSearch(product: Product, query: string) {
  return matchesSearchFields(productSearchFields(product), query);
}
