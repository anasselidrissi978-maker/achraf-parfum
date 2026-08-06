export function AdminSetup() {
  return <main className="grid min-h-dvh place-items-center bg-forest-deep p-6" dir="ltr">
    <div className="w-full max-w-xl rounded-md border border-white/10 bg-white p-8 shadow-deep sm:p-12">
      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-dark">Configuration requise</p>
      <h1 className="mt-3 font-display text-4xl text-forest-deep">Connecter Supabase</h1>
      <p className="mt-4 text-sm leading-7 text-muted">Ajoutez les variables suivantes dans votre fichier <code className="rounded bg-stone/50 px-1.5 py-0.5 text-forest">.env.local</code>, puis exécutez la migration SQL fournie.</p>
      <pre className="mt-6 overflow-x-auto rounded-sm bg-forest-deep p-5 text-xs leading-6 text-gold-light">NEXT_PUBLIC_SUPABASE_URL=...{"\n"}NEXT_PUBLIC_SUPABASE_ANON_KEY=...</pre>
      <p className="mt-5 text-xs text-muted">Migration : <code>supabase/migrations/202608060001_admin_dashboard_v1.sql</code></p>
    </div>
  </main>;
}

