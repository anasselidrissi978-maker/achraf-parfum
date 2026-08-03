"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { cx } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

export function Accordion({
  items,
  defaultOpen,
  className,
  itemClassName,
}: {
  items: AccordionItem[];
  defaultOpen?: string;
  className?: string;
  itemClassName?: string;
}) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);

  return (
    <div className={cx("divide-y divide-forest/10 border-y border-forest/10", className)}>
      {items.map((it) => {
        const isOpen = open === it.id;
        return (
          <div key={it.id} className={itemClassName}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : it.id)}
                aria-expanded={isOpen}
                aria-controls={`panel-${it.id}`}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span
                  className={cx(
                    "font-display text-[1.15rem] font-light transition-colors duration-400",
                    isOpen ? "text-forest" : "text-forest-deep group-hover:text-forest-soft",
                  )}
                >
                  {it.title}
                </span>
                <span className="relative grid size-5 shrink-0 place-items-center text-gold-dark">
                  <span className="absolute h-px w-3.5 bg-current" />
                  <span
                    className={cx(
                      "absolute h-3.5 w-px bg-current transition-transform duration-500 ease-[var(--ease-expo)]",
                      isOpen && "rotate-90 scale-y-0",
                    )}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`panel-${it.id}`}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-10 text-sm leading-relaxed text-ink-soft">
                    {it.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------- Onglets ----------------------------- */

export function Tabs({
  tabs,
  className,
}: {
  tabs: { id: string; label: string; content: ReactNode }[];
  className?: string;
}) {
  const [active, setActive] = useState(tabs[0]?.id);

  return (
    <div className={className}>
      <div
        role="tablist"
        className="flex gap-8 overflow-x-auto border-b border-forest/12 no-scrollbar"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            aria-controls={`tab-${t.id}`}
            onClick={() => setActive(t.id)}
            className={cx(
              "relative shrink-0 pb-4 text-2xs font-medium uppercase tracking-[0.2em] transition-colors duration-400",
              active === t.id ? "text-forest" : "text-faint hover:text-ink-soft",
            )}
          >
            {t.label}
            {active === t.id && (
              <motion.span
                layoutId="tab-underline"
                className="absolute inset-x-0 -bottom-px h-px bg-gold"
                transition={{ duration: 0.5, ease: EASE }}
              />
            )}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {tabs.map(
          (t) =>
            active === t.id && (
              <motion.div
                key={t.id}
                id={`tab-${t.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="pt-8"
              >
                {t.content}
              </motion.div>
            ),
        )}
      </AnimatePresence>
    </div>
  );
}
