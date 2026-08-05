import Link from "next/link";
import { cx } from "@/lib/utils";

/* ------------------------------------------------------------------
   Marque Achraf Parfum

   Le blason reprend la carte de la maison : hexagone clair, double
   filet doré, couronne et initiale A. Tout est vectoriel — aucune
   image, donc net à toutes les tailles et colorable en CSS.

   Les dimensions sont exprimées en `em` : la taille du logotype se
   pilote depuis le `font-size` du parent (`text-[1.05rem]`, etc.).
------------------------------------------------------------------- */

/** Contour de l'hexagone (pointe en haut), circonscrit dans 104 × 120. */
const HEX = "M52 2 102 31 102 89 52 118 2 89 2 31Z";
/** Même hexagone, rentré de ~7 unités — le second filet de la carte. */
const HEX_INNER = "M52 11 94.2 35.4 94.2 84.6 52 109 9.8 84.6 9.8 35.4Z";

/** Couronne seule — reprise à l'identique pour les filigranes du site. */
const CROWN_PATHS = (
  <>
    <path d="M3 6.6 9.6 13 20 2.4 30.4 13 37 6.6v11.9c0 .6-.5 1.1-1.1 1.1H4.1c-.6 0-1.1-.5-1.1-1.1Z" />
    <circle cx="3" cy="4.8" r="2.4" />
    <circle cx="37" cy="4.8" r="2.4" />
    <circle cx="20" cy="2" r="2" />
  </>
);

/* ==================================================================
   CARTOUCHE — le grand logotype d'en-tête

   Hexagone allongé à pointes latérales, double filet doré, couronne,
   nom en très grand, filet à losange, slogan arabe. Tout est en unités
   de `viewBox` : les proportions sont figées, le cartouche reste net à
   n'importe quelle largeur et se pilote par une seule valeur CSS.
================================================================== */

/** Géométrie des deux variantes. Une seule source pour éviter les doublons. */
const CARTOUCHE = {
  full: {
    viewBox: "0 0 980 260",
    outer: "M118 6 H862 L974 130 L862 254 H118 L6 130 Z",
    inner: "M132 20 H852 L954 130 L852 240 H132 L26 130 Z",
    cx: 490,
    crown: { x: 442, y: 22, scale: 2.4 },
    name: { y: 154, size: 80, length: 700 },
    rule: { y: 182, from: 290, to: 690, gap: 22 },
    tagline: { y: 226, size: 32 },
  },
  compact: {
    viewBox: "0 0 660 270",
    outer: "M96 6 H564 L654 135 L564 264 H96 L6 135 Z",
    inner: "M110 20 H550 L634 135 L550 250 H110 L26 135 Z",
    cx: 330,
    crown: { x: 290, y: 26, scale: 2 },
    name: { y: 152, size: 62, length: 450 },
    rule: { y: 180, from: 180 , to: 480, gap: 20 },
    tagline: { y: 220, size: 26 },
  },
} as const;

/**
 * Dégradé doré du cartouche.
 *
 * Les identifiants sont fixes : si deux cartouches coexistent (bureau +
 * mobile), les définitions sont rigoureusement identiques, la résolution
 * sur le premier `id` donne donc le bon rendu dans tous les cas.
 */
function GoldDefs() {
  return (
    <defs>
      <linearGradient id="ap-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--color-gold-light)" />
        <stop offset="45%" stopColor="var(--color-gold)" />
        <stop offset="100%" stopColor="var(--color-gold-dark)" />
      </linearGradient>
    </defs>
  );
}

/**
 * Grand cartouche horizontal — logotype principal de l'en-tête.
 *
 * `variant="compact"` resserre le cartouche pour les petits écrans :
 * mêmes éléments (couronne, nom, filet, slogan), proportions plus ramassées
 * pour que le nom reste lisible sur une faible largeur.
 */
export function LogoCartouche({
  variant = "full",
  className,
  tagline = "عطرك… تاج أناقتك",
}: {
  variant?: "full" | "compact";
  className?: string;
  tagline?: string;
}) {
  const g = CARTOUCHE[variant];
  const half = (g.rule.to - g.rule.from) / 2;

  return (
    <svg
      viewBox={g.viewBox}
      className={cx("h-auto w-full", className)}
      role="img"
      aria-label="Achraf Parfum"
    >
      <GoldDefs />

      {/* Plaque ivoire + double filet doré */}
      <path d={g.outer} fill="var(--color-paper)" />
      <path d={g.outer} fill="none" stroke="url(#ap-gold)" strokeWidth="4" />
      <path
        d={g.inner}
        fill="none"
        stroke="url(#ap-gold)"
        strokeWidth="1.5"
        opacity="0.75"
      />

      {/* Couronne */}
      <g
        transform={`translate(${g.crown.x} ${g.crown.y}) scale(${g.crown.scale})`}
        fill="url(#ap-gold)"
      >
        {CROWN_PATHS}
      </g>

      {/* Nom — `textLength` fige la chasse : rendu identique quel que soit
          l'état de chargement de la police. */}
      <text
        x={g.cx}
        y={g.name.y}
        textAnchor="middle"
        textLength={g.name.length}
        lengthAdjust="spacing"
        fill="url(#ap-gold)"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: `${g.name.size}px`,
          fontWeight: 600,
        }}
      >
        ACHRAF PARFUM
      </text>

      {/* Filet à losange */}
      <g stroke="url(#ap-gold)" strokeWidth="1.2" opacity="0.85">
        <line x1={g.rule.from} y1={g.rule.y} x2={g.cx - g.rule.gap} y2={g.rule.y} />
        <line x1={g.cx + g.rule.gap} y1={g.rule.y} x2={g.rule.to} y2={g.rule.y} />
      </g>
      <rect
        x={g.cx - 4}
        y={g.rule.y - 4}
        width="8"
        height="8"
        transform={`rotate(45 ${g.cx} ${g.rule.y})`}
        fill="url(#ap-gold)"
      />

      {/* Slogan arabe */}
      <text
        x={g.cx}
        y={g.tagline.y}
        textAnchor="middle"
        direction="rtl"
        fill="url(#ap-gold)"
        opacity="0.92"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: `${g.tagline.size}px`,
          fontWeight: 400,
        }}
      >
        {tagline}
      </text>

      {/* Le nom est déjà porté par aria-label : on masque le double lecture. */}
      <title>Achraf Parfum — {tagline}</title>
    </svg>
  );
}

/** Cartouche cliquable — version d'en-tête. */
export function LogoCartoucheLink({
  href,
  variant,
  className,
}: {
  href: string;
  variant?: "full" | "compact";
  className?: string;
}) {
  return (
    <Link href={href} aria-label="Achraf Parfum — accueil" className={cx("block", className)}>
      <LogoCartouche variant={variant} />
    </Link>
  );
}

/**
 * Blason hexagonal — couronne + initiale, sur fond clair cerné d'or.
 * `fill` de l'hexagone et couleur du filet sont réglables par les classes.
 */
export function LogoMark({
  className,
  plateClassName = "fill-paper",
  goldClassName = "text-gold",
}: {
  className?: string;
  /** Remplissage de l'hexagone — `fill-paper` par défaut, `fill-transparent` sur fond sombre. */
  plateClassName?: string;
  /** Couleur des filets, de la couronne et de l'initiale. */
  goldClassName?: string;
}) {
  return (
    <svg
      viewBox="0 0 104 120"
      className={cx("h-[4.4em] w-auto", goldClassName, className)}
      fill="none"
      aria-hidden
    >
      {/* Plaque + double filet doré */}
      <path d={HEX} className={plateClassName} />
      <path d={HEX} stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
      <path
        d={HEX_INNER}
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.55"
      />

      {/* Couronne */}
      <g transform="translate(30 33) scale(1.1)" fill="currentColor">
        {CROWN_PATHS}
      </g>

      {/* Initiale */}
      <text
        x="52"
        y="95"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "44px",
          fontWeight: 500,
          letterSpacing: "0.02em",
        }}
      >
        A
      </text>
    </svg>
  );
}

/**
 * Logotype complet — blason, nom de la maison, slogan arabe.
 *
 * `variant="stacked"` : blason au-dessus du nom (en-tête, pied de page).
 * `variant="inline"`  : blason à gauche du nom (en-tête condensé, tiroir mobile).
 */
export function Logo({
  className,
  crownClassName,
  markClassName,
  plateClassName,
  compact,
  variant,
  showTagline = true,
  tagline = "عطرك… تاج أناقتك",
  href = "/",
}: {
  className?: string;
  /** Alias historique de `markClassName`. */
  crownClassName?: string;
  markClassName?: string;
  plateClassName?: string;
  /** Raccourci pour `variant="inline"` sans slogan. */
  compact?: boolean;
  variant?: "stacked" | "inline";
  showTagline?: boolean;
  tagline?: string;
  href?: string | null;
}) {
  const inline = variant ? variant === "inline" : Boolean(compact);
  const withTagline = showTagline && !inline;
  const gold = markClassName ?? crownClassName;

  const wordmark = (
    <span className={cx("flex flex-col", inline ? "items-start" : "items-center")}>
      <span
        className={cx(
          "font-display font-normal leading-[0.9] [font-feature-settings:'lnum']",
          inline ? "text-[1.75em] tracking-[0.16em]" : "text-[2.5em] tracking-[0.14em]",
        )}
      >
        ACHRAF
      </span>
      <span
        className={cx(
          "font-sans font-light opacity-80",
          inline
            ? "mt-[0.25em] text-[0.62em] tracking-[0.42em]"
            : "mt-[0.5em] text-[0.78em] tracking-[0.58em]",
        )}
      >
        PARFUM
      </span>
    </span>
  );

  const mark = (
    <span
      className={cx(
        "inline-flex select-none leading-none",
        inline ? "flex-row items-center gap-[0.7em]" : "flex-col items-center",
        className,
      )}
    >
      <LogoMark
        className={cx(inline ? "h-[2.6em]" : "mb-[0.55em] h-[4.4em]", gold)}
        goldClassName={gold ?? "text-gold"}
        plateClassName={plateClassName}
      />
      {wordmark}
      {withTagline && (
        <span
          lang="ar"
          dir="rtl"
          className="mt-[0.7em] font-sans text-[0.82em] font-light leading-none text-gold-dark"
        >
          {tagline}
        </span>
      )}
    </span>
  );

  if (!href) return mark;

  return (
    <Link href={href} aria-label="Achraf Parfum — accueil" className="inline-block">
      {mark}
    </Link>
  );
}

/** Monogramme couronne seul — favicon, filigranes, séparateurs. */
export function Crown({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 22"
      className={cx("h-4 w-auto text-gold", className)}
      fill="currentColor"
      aria-hidden
    >
      {CROWN_PATHS}
    </svg>
  );
}
