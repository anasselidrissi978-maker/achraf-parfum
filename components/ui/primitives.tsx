import type { ReactNode } from "react";
import { cx, formatPrice } from "@/lib/utils";
import type { Locale } from "@/lib/locale";
import { PRICES_PUBLISHED, priceOnRequestLabel, pricePendingLabel } from "@/lib/pricing";
import { IconStar } from "./Icons";

/* ------------------------------- Badge ------------------------------- */

type BadgeTone = "neutral" | "gold" | "forest" | "danger" | "sage" | "outline";

const badgeTones: Record<BadgeTone, string> = {
  neutral: "bg-stone/70 text-ink-soft",
  gold: "bg-gold text-forest-deep",
  forest: "bg-forest text-cream",
  danger: "bg-wine text-cream",
  sage: "bg-sage-tint text-forest",
  outline: "border border-current text-forest-deep",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex h-6 items-center rounded-xs px-2.5 text-2xs font-medium uppercase tracking-[0.14em]",
        badgeTones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* -------------------------------- Tag -------------------------------- */

export function Tag({
  children,
  active,
  className,
}: {
  children: ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex h-8 items-center rounded-pill border px-3.5 text-2xs uppercase tracking-[0.14em] transition-colors duration-400",
        active
          ? "border-forest bg-forest text-cream"
          : "border-forest/15 text-ink-soft hover:border-forest/45",
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ------------------------------- Prix -------------------------------- */

/**
 * Prix produit.
 *
 * Tant que les tarifs ne sont pas publiés (`lib/pricing`), affiche « Prix
 * bientôt disponible » à la place du montant, et masque le prix barré :
 * une remise calculée sur un tarif provisoire reste une affirmation de prix.
 */
export function Price({
  value,
  compareAt,
  size = "md",
  className,
  locale = "fr",
}: {
  value: number;
  compareAt?: number | null;
  size?: "sm" | "md" | "lg";
  className?: string;
  locale?: Locale;
}) {
  const scale = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-[1.5rem] leading-none",
  }[size];

  // Prix non publié, ou non renseigné (0 en base) : un libellé, jamais « 0 MAD ».
  if (!PRICES_PUBLISHED || !(value > 0)) {
    return (
      <span
        className={cx(
          "inline-flex items-baseline font-display font-light italic text-gold-dark",
          scale,
          className,
        )}
      >
        {PRICES_PUBLISHED ? priceOnRequestLabel[locale] : pricePendingLabel[locale]}
      </span>
    );
  }

  return (
    <span className={cx("tnum inline-flex items-baseline gap-2", scale, className)}>
      <span className={cx(compareAt && "text-wine")}>{formatPrice(value)}</span>
      {compareAt ? (
        <s className="text-[0.85em] text-faint decoration-faint/70">
          {formatPrice(compareAt)}
        </s>
      ) : null}
    </span>
  );
}

/* ------------------------------ Notation ----------------------------- */

export function Rating({
  value,
  count,
  size = 14,
  className,
}: {
  value: number;
  count?: number;
  size?: number;
  className?: string;
}) {
  // Produit sans avis réel : jamais d'étoiles ni de note inventée.
  if (count === 0) {
    return (
      <span className={cx("inline-flex items-center gap-1.5", className)}>
        <span className="text-2xs uppercase tracking-[0.14em] text-gold-dark">Nouveauté</span>
      </span>
    );
  }

  return (
    <span className={cx("inline-flex items-center gap-1.5", className)}>
      <span className="flex text-gold" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <IconStar key={i} width={size} height={size} filled={i <= Math.round(value)} />
        ))}
      </span>
      <span className="sr-only">{value} sur 5</span>
      {count !== undefined && (
        <span className="tnum text-2xs text-muted">
          {value.toFixed(1)} · {count} avis
        </span>
      )}
    </span>
  );
}

/* ------------------------------ Squelette ---------------------------- */

export function Skeleton({ className }: { className?: string }) {
  return <div className={cx("skeleton rounded-xs", className)} aria-hidden />;
}

export function ProductCardSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="ratio-bottle w-full" />
      <Skeleton className="h-2.5 w-1/3" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  );
}

/* -------------------------- Jauge horizontale ------------------------ */

export function Meter({
  label,
  value,
  max = 10,
  hint,
}: {
  label: string;
  value: number;
  max?: number;
  hint?: string;
}) {
  const pct = Math.round((value / max) * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-2xs uppercase tracking-[0.16em] text-muted">{label}</span>
        {hint && <span className="text-2xs text-faint">{hint}</span>}
      </div>
      <div
        className="mt-2 h-px w-full bg-forest/12"
        role="meter"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
      >
        <div
          className="h-px bg-gold transition-[width] duration-1000 ease-[var(--ease-expo)]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ------------------------------ Séparateur --------------------------- */

export function Diamond({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cx("inline-block size-[5px] rotate-45 bg-gold", className)}
    />
  );
}

export function RuleGold({ className }: { className?: string }) {
  return <div aria-hidden className={cx("rule-gold w-full", className)} />;
}
