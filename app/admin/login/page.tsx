import { redirect } from "next/navigation";
import { AdminSetup } from "@/components/admin/AdminSetup";
import { LoginForm } from "@/components/admin/LoginForm";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLoginPage() {
  if (!isSupabaseConfigured) return <AdminSetup />;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/admin");

  return <main className="grid min-h-dvh lg:grid-cols-[1.1fr_0.9fr]" dir="ltr">
    <section className="relative hidden overflow-hidden bg-forest-deep p-16 text-ivory lg:flex lg:flex-col lg:justify-between">
      <div className="absolute -right-32 -top-32 size-[520px] rounded-full border border-gold/10" />
      <div><p className="font-display text-3xl tracking-[0.08em] text-gold-light">ACHRAF PARFUM</p><p className="mt-2 text-[10px] uppercase tracking-[0.34em] text-white/45">Administration</p></div>
      <div className="max-w-lg"><p className="text-[10px] uppercase tracking-[0.3em] text-gold">Maison de parfumerie</p><h1 className="mt-6 font-display text-6xl leading-[0.95] text-ivory">Gérez l’essentiel,<br/><span className="italic text-gold-light">simplement.</span></h1><p className="mt-7 max-w-md text-sm leading-7 text-white/55">Produits, commandes et clients réunis dans une interface claire.</p></div>
      <p className="text-xs text-white/35">Accès réservé à l’équipe Achraf Parfum.</p>
    </section>
    <section className="grid place-items-center bg-[#f5f6f3] p-6 sm:p-12">
      <div className="w-full max-w-md rounded-md border border-stone bg-white p-7 shadow-soft sm:p-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">Espace sécurisé</p>
        <h2 className="mt-3 font-display text-4xl text-forest-deep">Connexion</h2>
        <p className="mt-2 text-sm text-muted">Accédez au tableau de bord administrateur.</p>
        <LoginForm />
      </div>
    </section>
  </main>;
}

