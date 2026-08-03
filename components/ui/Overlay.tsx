"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "@/lib/utils";
import { IconClose } from "./Icons";

const EASE = [0.16, 1, 0.3, 1] as const;

function useLockScroll(open: boolean) {
  useEffect(() => {
    if (!open) return;
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [open]);
}

function useDismiss(open: boolean, onClose: () => void, ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const nodes = ref.current.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])',
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const t = setTimeout(() => {
      ref.current
        ?.querySelector<HTMLElement>('[data-autofocus],button,a[href],input')
        ?.focus();
    }, 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onClose, ref]);
}

/* ------------------------------- Scrim ------------------------------- */

function Scrim({ onClick }: { onClick: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-90 bg-forest-deep/45 backdrop-blur-[3px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      onClick={onClick}
    />
  );
}

/* ------------------------------- Modale ------------------------------ */

export function Modal({
  open,
  onClose,
  title,
  children,
  size = "md",
  className,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLockScroll(open);
  useDismiss(open, onClose, ref);

  const widths = {
    sm: "max-w-md",
    md: "max-w-xl",
    lg: "max-w-3xl",
    xl: "max-w-6xl",
  }[size];

  return (
    <AnimatePresence>
      {open && (
        <>
          <Scrim onClick={onClose} />
          <div className="fixed inset-0 z-100 grid place-items-center overflow-y-auto p-4 sm:p-8">
            <motion.div
              ref={ref}
              role="dialog"
              aria-modal="true"
              aria-label={title}
              className={cx(
                "relative w-full bg-paper shadow-deep",
                widths,
                className,
              )}
              initial={{ opacity: 0, y: 22, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <button
                onClick={onClose}
                aria-label="Fermer"
                className="absolute right-3 top-3 z-10 grid size-10 place-items-center text-ink-soft transition-colors hover:text-forest"
              >
                <IconClose />
              </button>
              {title && (
                <header className="border-b border-forest/10 px-7 py-5 pr-14">
                  <h2 className="text-d5">{title}</h2>
                </header>
              )}
              {children}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------- Tiroir ------------------------------ */

export function Drawer({
  open,
  onClose,
  title,
  side = "right",
  children,
  footer,
  width = "max-w-[30rem]",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: "right" | "left";
  children: ReactNode;
  footer?: ReactNode;
  width?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLockScroll(open);
  useDismiss(open, onClose, ref);

  return (
    <AnimatePresence>
      {open && (
        <>
          <Scrim onClick={onClose} />
          <motion.aside
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cx(
              "fixed inset-y-0 z-100 flex w-full flex-col bg-ivory shadow-deep",
              width,
              side === "right" ? "right-0" : "left-0",
            )}
            initial={{ x: side === "right" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: side === "right" ? "100%" : "-100%" }}
            transition={{ duration: 0.62, ease: EASE }}
          >
            <header className="flex items-center justify-between border-b border-forest/10 px-6 py-5">
              <h2 className="font-display text-[1.35rem] font-light">{title}</h2>
              <button
                onClick={onClose}
                aria-label="Fermer"
                className="grid size-9 place-items-center text-ink-soft transition-colors hover:text-forest"
              >
                <IconClose />
              </button>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {children}
            </div>
            {footer && (
              <div className="border-t border-forest/10 bg-cream/60 px-6 py-5">
                {footer}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
