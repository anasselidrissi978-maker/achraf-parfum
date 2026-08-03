"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Crown } from "@/components/ui/Logo";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // À brancher sur votre outil de suivi d'erreurs en production.
    console.error(error);
  }, [error]);

  return (
    <section className="shell flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <Crown className="h-6" />
      <p className="eyebrow mt-8">Incident technique</p>
      <h1 className="mt-5 max-w-2xl text-d3">
        Quelque chose s&apos;est{" "}
        <span className="display-italic text-gold-dark">mal évaporé</span>
      </h1>
      <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted">
        Cette page n&apos;a pas pu s&apos;afficher correctement. Ce n&apos;est pas de votre
        fait — réessayez, ou revenez à la boutique.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>Réessayer</Button>
        <ButtonLink href="/" variant="outline">
          Retour à l&apos;accueil
        </ButtonLink>
      </div>

      {error.digest && (
        <p className="mt-10 text-2xs text-faint">
          Référence de l&apos;incident&nbsp;: <span className="tnum">{error.digest}</span>
        </p>
      )}
    </section>
  );
}
