import clsx, { type ClassValue } from "clsx";

export const cx = (...inputs: ClassValue[]) => clsx(inputs);

const dirhams = new Intl.NumberFormat("fr-MA", {
  style: "currency",
  currency: "MAD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export const formatPrice = (n: number) =>
  dirhams.format(n).replace(/ /g, " ");

export const formatNumber = (n: number) =>
  new Intl.NumberFormat("fr-MA").format(n);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-MA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));

export function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Retire les accents pour la recherche insensible aux diacritiques. */
export const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

export const genderLabel = (g: string) =>
  g === "homme" ? "Homme" : g === "femme" ? "Femme" : "Unisexe";

export const statusLabel = (s: string) =>
  s === "in" ? "En stock" : s === "low" ? "Dernières pièces" : "Bientôt disponible";

/** Nombre de jours restants avant une date, borné à 0. */
export const daysUntil = (iso: string) =>
  Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000));

/** Contraste relatif approximatif pour choisir une couleur de texte. */
export function isDarkHex(hex: string) {
  const h = hex.replace("#", "");
  const v =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.55;
}
