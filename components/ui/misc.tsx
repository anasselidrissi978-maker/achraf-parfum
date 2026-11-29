"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { cx } from "@/lib/utils";
import { IconChevron } from "./Icons";

/* ------------------------------------------------------------------
   Compte à rebours
------------------------------------------------------------------- */

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function Countdown({
  to,
  compact,
  className,
}: {
  to: string;
  compact?: boolean;
  className?: string;
}) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const target = new Date(to).getTime();
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [to]);

  if (left === null) {
    return (
      <div className={cx("flex gap-2", className)} aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="skeleton h-12 w-14" />
        ))}
      </div>
    );
  }

  const d = Math.floor(left / 86_400_000);
  const h = Math.floor((left % 86_400_000) / 3_600_000);
  const m = Math.floor((left % 3_600_000) / 60_000);
  const s = Math.floor((left % 60_000) / 1000);
  const units: [number, string][] = [
    [d, "Jours"],
    [h, "Heures"],
    [m, "Min"],
    [s, "Sec"],
  ];

  if (compact) {
    return (
      <span className={cx("tnum text-sm", className)}>
        {d > 0 && `${d}j `}
        {pad(h)}:{pad(m)}:{pad(s)}
      </span>
    );
  }

  return (
    <div className={cx("flex gap-2.5", className)}>
      {units.map(([v, label]) => (
        <div
          key={label}
          className="min-w-[3.75rem] border border-current/20 px-2.5 py-2 text-center"
        >
          <span className="tnum block font-display text-[1.75rem] leading-none">
            {pad(v)}
          </span>
          <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.16em] opacity-60">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------
   Bandeau défilant
------------------------------------------------------------------- */

export function Marquee({
  items,
  className,
  separator = "◆",
}: {
  items: string[];
  className?: string;
  separator?: string;
}) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 text-2xs uppercase tracking-[0.28em]">
            {t}
          </span>
          <span className="text-[0.5rem] opacity-50">{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={cx("relative flex overflow-hidden", className)}>
      <div className="animate-marquee flex min-w-max">
        {row}
        {row}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Titre de section
------------------------------------------------------------------- */

export function SectionHeading({
  kicker,
  title,
  intro,
  align = "center",
  action,
  className,
  tone,
}: {
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left" | "between";
  action?: ReactNode;
  className?: string;
  tone?: "light";
}) {
  const body = (
    <div
      className={cx(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
      )}
    >
      {kicker && (
        <p className={cx("eyebrow", tone === "light" && "text-gold-light")}>{kicker}</p>
      )}
      <h2
        className={cx(
          "mt-3.5 text-d3",
          tone === "light" && "text-cream",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cx(
            "mt-5 text-base leading-relaxed",
            tone === "light" ? "text-cream/70" : "text-muted",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );

  if (align === "between") {
    return (
      <div
        className={cx(
          "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
          className,
        )}
      >
        {body}
        {action}
      </div>
    );
  }

  return (
    <div className={className}>
      {body}
      {action && (
        <div className={cx("mt-8", align === "center" && "flex justify-center")}>
          {action}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------
   Fil d'Ariane
------------------------------------------------------------------- */

/**
 * Fil d'Ariane.
 *
 * `items[].href` s'écrit sans préfixe de langue (ex. `/journal`) : le
 * composant applique `localePath` lui-même, en s'appuyant sur l'URL
 * courante — les appelants n'ont pas à connaître la locale active.
 */
export function Breadcrumbs({
  items,
  tone,
  className,
}: {
  items: { label: string; href?: string }[];
  tone?: "light";
  className?: string;
}) {
  const locale = getLocaleFromPathname(usePathname());

  return (
    <nav aria-label={locale === "ar" ? "مسار التنقل" : "Fil d’Ariane"} className={className}>
      <ol
        className={cx(
          "flex flex-wrap items-center gap-1.5 text-2xs",
          tone === "light" ? "text-cream/60" : "text-muted",
        )}
      >
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {it.href ? (
              <Link
                href={localePath(locale, it.href)}
                className="transition-colors hover:text-gold-dark"
              >
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="opacity-70">
                {it.label}
              </span>
            )}
            {i < items.length - 1 && (
              <IconChevron width={11} height={11} className="opacity-40 rtl:rotate-180" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------
   Indicateur de défilement
------------------------------------------------------------------- */

export function ScrollCue({ label = "Défiler" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-[0.6rem] uppercase tracking-[0.28em] opacity-55">
        {label}
      </span>
      <span className="relative block h-12 w-px overflow-hidden bg-current/20">
        <span className="absolute inset-x-0 top-0 h-1/2 animate-[ap-drift_2.6s_var(--ease-inout)_infinite] bg-current" />
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------
   État vide
------------------------------------------------------------------- */

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon?: ReactNode;
  title: string;
  body?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      {icon && <div className="mb-6 flex justify-center text-sage">{icon}</div>}
      <h3 className="text-d5">{title}</h3>
      {body && <p className="mt-3 text-sm text-muted">{body}</p>}
      {action && <div className="mt-8 flex justify-center">{action}</div>}
    </div>
  );
}
