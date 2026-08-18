"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartLine } from "./types";

/* ============================================================
   PANIER
   ============================================================ */

interface CartState {
  lines: CartLine[];
  coupon: string | null;
  add: (slug: string, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  count: () => number;
}

/** Aucun code n'est activé tant que le client n'a pas confirmé une offre. */
export const COUPONS: Record<string, { pct: number; label: string }> = {};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      coupon: null,
      add: (slug, qty = 1) =>
        set((s) => {
          const found = s.lines.find((l) => l.slug === slug);
          return found
            ? {
                lines: s.lines.map((l) =>
                  l.slug === slug ? { ...l, qty: Math.min(10, l.qty + qty) } : l,
                ),
              }
            : { lines: [...s.lines, { slug, qty }] };
        }),
      remove: (slug) =>
        set((s) => ({ lines: s.lines.filter((l) => l.slug !== slug) })),
      setQty: (slug, qty) =>
        set((s) => ({
          lines:
            qty <= 0
              ? s.lines.filter((l) => l.slug !== slug)
              : s.lines.map((l) => (l.slug === slug ? { ...l, qty } : l)),
        })),
      clear: () => set({ lines: [], coupon: null }),
      applyCoupon: (code) => {
        const key = code.trim().toUpperCase();
        if (!COUPONS[key]) return false;
        set({ coupon: key });
        return true;
      },
      removeCoupon: () => set({ coupon: null }),
      count: () => get().lines.reduce((n, l) => n + l.qty, 0),
    }),
    { name: "ap-cart", storage: createJSONStorage(() => localStorage) },
  ),
);

/* ============================================================
   FAVORIS
   ============================================================ */

interface WishlistState {
  slugs: string[];
  toggle: (slug: string) => void;
  has: (slug: string) => boolean;
  clear: () => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) =>
        set((s) => ({
          slugs: s.slugs.includes(slug)
            ? s.slugs.filter((x) => x !== slug)
            : [slug, ...s.slugs],
        })),
      has: (slug) => get().slugs.includes(slug),
      clear: () => set({ slugs: [] }),
    }),
    { name: "ap-wishlist", storage: createJSONStorage(() => localStorage) },
  ),
);

/* ============================================================
   COMPARATEUR  (3 max)
   ============================================================ */

interface CompareState {
  slugs: string[];
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

export const useCompare = create<CompareState>()(
  persist(
    (set) => ({
      slugs: [],
      toggle: (slug) =>
        set((s) => ({
          slugs: s.slugs.includes(slug)
            ? s.slugs.filter((x) => x !== slug)
            : [...s.slugs, slug].slice(-3),
        })),
      remove: (slug) => set((s) => ({ slugs: s.slugs.filter((x) => x !== slug) })),
      clear: () => set({ slugs: [] }),
    }),
    { name: "ap-compare", storage: createJSONStorage(() => localStorage) },
  ),
);

/* ============================================================
   PRODUITS RÉCEMMENT VUS
   ============================================================ */

interface RecentState {
  slugs: string[];
  push: (slug: string) => void;
}

export const useRecent = create<RecentState>()(
  persist(
    (set) => ({
      slugs: [],
      push: (slug) =>
        set((s) => ({ slugs: [slug, ...s.slugs.filter((x) => x !== slug)].slice(0, 8) })),
    }),
    { name: "ap-recent", storage: createJSONStorage(() => localStorage) },
  ),
);

/* ============================================================
   ALERTES DE DISPONIBILITÉ
   ============================================================ */

interface AlertState {
  slugs: string[];
  subscribe: (slug: string) => void;
  has: (slug: string) => boolean;
}

export const useAlerts = create<AlertState>()(
  persist(
    (set, get) => ({
      slugs: [],
      subscribe: (slug) =>
        set((s) => ({ slugs: s.slugs.includes(slug) ? s.slugs : [...s.slugs, slug] })),
      has: (slug) => get().slugs.includes(slug),
    }),
    { name: "ap-alerts", storage: createJSONStorage(() => localStorage) },
  ),
);

/* ============================================================
   INTERFACE  (tiroirs, recherche, aperçu rapide, notifications)
   ============================================================ */

export interface Toast {
  id: number;
  title: string;
  body?: string;
  tone?: "default" | "success" | "danger";
  image?: string;
  href?: string;
}

interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  quickView: string | null;
  toasts: Toast[];
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  toggleMenu: (v?: boolean) => void;
  setQuickView: (slug: string | null) => void;
  closeOverlays: () => void;
  toast: (t: Omit<Toast, "id">) => void;
  dismiss: (id: number) => void;
}

let toastId = 0;

export const useUI = create<UIState>((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  quickView: null,
  toasts: [],
  openCart: () => set({ cartOpen: true, searchOpen: false, menuOpen: false }),
  closeCart: () => set({ cartOpen: false }),
  openSearch: () => set({ searchOpen: true, cartOpen: false, menuOpen: false }),
  closeSearch: () => set({ searchOpen: false }),
  toggleMenu: (v) => set((s) => ({ menuOpen: v ?? !s.menuOpen })),
  setQuickView: (slug) => set({ quickView: slug }),
  closeOverlays: () =>
    set({ cartOpen: false, searchOpen: false, menuOpen: false, quickView: null }),
  toast: (t) =>
    set((s) => {
      const id = ++toastId;
      setTimeout(() => {
        useUI.setState((st) => ({ toasts: st.toasts.filter((x) => x.id !== id) }));
      }, 4200);
      return { toasts: [...s.toasts, { ...t, id }].slice(-3) };
    }),
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));
