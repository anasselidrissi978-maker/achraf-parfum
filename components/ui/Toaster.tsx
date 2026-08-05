"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { useUI } from "@/lib/store";
import { cx } from "@/lib/utils";
import { IconCheck, IconClose } from "./Icons";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Toaster() {
  const toasts = useUI((s) => s.toasts);
  const dismiss = useUI((s) => s.dismiss);
  // Un seul point de localisation : chaque `toast({ href: "/panier" })` du
  // code appelant reste écrit sans préfixe, la marque est ajoutée ici.
  const locale = getLocaleFromPathname(usePathname());

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-110 flex flex-col items-center gap-2.5 p-4 sm:bottom-auto sm:right-0 sm:top-24 sm:items-end sm:p-6"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
            className={cx(
              "pointer-events-auto flex w-full max-w-[24rem] items-center gap-3.5 border bg-paper p-3 shadow-lift",
              t.tone === "danger"
                ? "border-danger/30"
                : t.tone === "success"
                  ? "border-success/30"
                  : "border-forest/12",
            )}
          >
            {t.image ? (
              <Image
                src={t.image}
                alt=""
                width={56}
                height={70}
                className="size-14 shrink-0 object-cover"
              />
            ) : (
              <span
                className={cx(
                  "grid size-9 shrink-0 place-items-center rounded-pill",
                  t.tone === "danger"
                    ? "bg-danger/10 text-danger"
                    : "bg-forest-tint text-forest",
                )}
              >
                <IconCheck width={16} height={16} strokeWidth={1.6} />
              </span>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-forest-deep">{t.title}</p>
              {t.body && <p className="truncate text-2xs text-muted">{t.body}</p>}
              {t.href && (
                <Link
                  href={localePath(locale, t.href)}
                  className="mt-1 inline-block text-2xs uppercase tracking-[0.14em] text-gold-dark link-underline"
                >
                  Voir
                </Link>
              )}
            </div>

            <button
              onClick={() => dismiss(t.id)}
              aria-label="Fermer la notification"
              className="grid size-7 shrink-0 place-items-center text-faint transition-colors hover:text-forest"
            >
              <IconClose width={15} height={15} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
