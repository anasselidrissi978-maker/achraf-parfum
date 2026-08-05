import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/utils";

type Variant =
  | "solid"
  | "outline"
  | "outlineLight"
  | "ghost"
  | "gold"
  | "light"
  | "ambience";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  solid:
    "bg-forest text-cream border border-forest hover:bg-forest-deep hover:border-forest-deep",
  outline:
    "border border-forest/25 text-forest-deep hover:border-forest hover:bg-forest hover:text-cream",
  /** Contour clair — à utiliser sur les fonds sombres (hero, pied de page). */
  outlineLight:
    "border border-cream/35 text-cream hover:border-cream hover:bg-cream hover:text-forest-deep",
  ghost: "text-forest-deep hover:text-gold-dark border border-transparent",
  gold: "bg-gold text-forest-deep border border-gold hover:bg-gold-dark hover:border-gold-dark hover:text-cream",
  light:
    "bg-cream text-forest-deep border border-cream hover:bg-paper hover:border-stone",
  ambience:
    "border border-[var(--amb-accent)] text-[var(--amb-accent)] hover:bg-[var(--amb-accent)] hover:text-[var(--amb-bg)]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-2xs tracking-[0.16em]",
  md: "h-12 px-7 text-xs tracking-[0.18em]",
  lg: "h-14 px-9 text-xs tracking-[0.2em]",
};

interface Common {
  variant?: Variant;
  size?: Size;
  block?: boolean;
  icon?: ReactNode;
  iconLeft?: ReactNode;
  className?: string;
  children: ReactNode;
}

const cls = (v: Variant, s: Size, block?: boolean, extra?: string) =>
  cx(
    "group/btn relative inline-flex items-center justify-center gap-2.5 rounded-xs font-medium uppercase",
    "transition-[background-color,color,border-color,transform] duration-500 ease-[var(--ease-expo)]",
    "active:scale-[0.985] disabled:pointer-events-none disabled:opacity-40",
    variants[v],
    sizes[s],
    block && "w-full",
    extra,
  );

export function Button({
  variant = "solid",
  size = "md",
  block,
  icon,
  iconLeft,
  className,
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cls(variant, size, block, className)} {...rest}>
      {iconLeft}
      <span>{children}</span>
      {icon && (
        <span className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover/btn:translate-x-1">
          {icon}
        </span>
      )}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "solid",
  size = "md",
  block,
  icon,
  iconLeft,
  className,
  children,
  prefetch,
  onClick,
}: Common & { href: string; prefetch?: boolean; onClick?: () => void }) {
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const inner = (
    <>
      {iconLeft}
      <span>{children}</span>
      {icon && (
        <span className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover/btn:translate-x-1">
          {icon}
        </span>
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={cls(variant, size, block, className)}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      prefetch={prefetch}
      onClick={onClick}
      className={cls(variant, size, block, className)}
    >
      {inner}
    </Link>
  );
}

/** Bouton icône circulaire — barre d'action produit, en-tête, tiroirs. */
export function IconButton({
  label,
  className,
  children,
  ...rest
}: { label: string; className?: string; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      aria-label={label}
      title={label}
      className={cx(
        "inline-grid size-10 place-items-center rounded-pill text-forest-deep",
        "transition-[background-color,color,transform] duration-400 ease-[var(--ease-expo)]",
        "hover:bg-forest hover:text-cream active:scale-95",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
