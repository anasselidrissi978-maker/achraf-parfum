"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { inputClass, labelClass, primaryButtonClass } from "./AdminUI";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    const form = new FormData(event.currentTarget);
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email: String(form.get("email")), password: String(form.get("password")) });
    if (signInError) { setError("Email ou mot de passe incorrect."); setLoading(false); return; }
    router.replace("/admin"); router.refresh();
  }

  return <form onSubmit={submit} className="mt-8 space-y-5">
    <div><label className={labelClass} htmlFor="email">Adresse email</label><input className={inputClass} id="email" name="email" type="email" autoComplete="email" required /></div>
    <div><label className={labelClass} htmlFor="password">Mot de passe</label><input className={inputClass} id="password" name="password" type="password" autoComplete="current-password" required /></div>
    {error && <p role="alert" className="rounded-sm bg-red-50 px-4 py-3 text-xs text-red-700">{error}</p>}
    <button disabled={loading} className={`${primaryButtonClass} w-full`}>{loading ? "Connexion…" : "Se connecter"}</button>
  </form>;
}

