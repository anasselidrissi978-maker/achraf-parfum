import Link from "next/link";
import { cx } from "@/lib/utils";

/**
 * Marque Achraf Parfum — couronne + logotype.
 * `currentColor` pour la couronne, le logotype hérite de la couleur du parent.
 */
export function Logo({
  className,
  crownClassName,
  compact,
  href = "/",
}: {
  className?: string;
  crownClassName?: string;
  compact?: boolean;
  href?: string | null;
}) {
  const mark = (
    <span
      className={cx(
        "inline-flex select-none flex-col items-center leading-none",
        className,
      )}
    >
      {!compact && (
        <svg
          viewBox="0 0 40 22"
          className={cx("mb-1.5 h-[0.85em] w-auto text-gold", crownClassName)}
          fill="currentColor"
          aria-hidden
        >
          <path d="M3 6.6 9.6 13 20 2.4 30.4 13 37 6.6v11.9c0 .6-.5 1.1-1.1 1.1H4.1c-.6 0-1.1-.5-1.1-1.1Z" />
          <circle cx="3" cy="4.8" r="2.4" />
          <circle cx="37" cy="4.8" r="2.4" />
          <circle cx="20" cy="2" r="2" />
        </svg>
      )}
      <span className="font-display text-[1.55em] font-normal tracking-[0.22em] [font-feature-settings:'lnum']">
        ACHRAF
      </span>
      <span className="mt-0.5 font-sans text-[0.52em] font-light tracking-[0.52em] opacity-80">
        PARFUM
      </span>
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
      <path d="M3 6.6 9.6 13 20 2.4 30.4 13 37 6.6v11.9c0 .6-.5 1.1-1.1 1.1H4.1c-.6 0-1.1-.5-1.1-1.1Z" />
      <circle cx="3" cy="4.8" r="2.4" />
      <circle cx="37" cy="4.8" r="2.4" />
      <circle cx="20" cy="2" r="2" />
    </svg>
  );
}
