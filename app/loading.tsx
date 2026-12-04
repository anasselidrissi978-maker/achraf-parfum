import { Crown } from "@/components/ui/Logo";

/** Écran de transition entre les routes — discret, sans clignotement. */
export default function Loading() {
  return (
    <div
      className="flex min-h-[100svh] flex-col items-center justify-center gap-6"
      role="status"
      aria-live="polite"
    >
      <Crown className="h-5 animate-breathe" />
      <span className="sr-only">Chargement…</span>
      <span className="block h-px w-32 overflow-hidden bg-forest/10">
        <span className="block h-px w-1/3 animate-marquee bg-gold" />
      </span>
    </div>
  );
}
