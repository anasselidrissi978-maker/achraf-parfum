"use client";

import "./globals.css";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="fr">
      <body>
        <main className="shell flex min-h-screen flex-col items-center justify-center gap-6 text-center">
          <h1 className="font-display text-4xl text-forest-deep">Catalogue temporairement indisponible</h1>
          <p className="max-w-lg text-muted">Le chargement des parfums a échoué. Veuillez réessayer dans quelques instants.</p>
          <p lang="ar" dir="rtl" className="max-w-lg text-muted">تعذر تحميل العطور مؤقتًا. يرجى المحاولة بعد قليل.</p>
          <button type="button" onClick={reset} className="min-h-11 bg-forest px-6 text-sm text-cream">
            Réessayer / إعادة المحاولة
          </button>
        </main>
      </body>
    </html>
  );
}
