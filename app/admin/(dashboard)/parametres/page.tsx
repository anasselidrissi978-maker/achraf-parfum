import { saveSettings } from "@/app/admin/actions";
import { inputClass, labelClass, PageHeader, Panel, primaryButtonClass } from "@/components/admin/AdminUI";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data: settings } = await supabase.from("store_settings").select("*").eq("id", 1).single();
  return <><PageHeader eyebrow="Boutique" title="Paramètres" description="Coordonnées et conditions de livraison utilisées par la boutique." /><Panel className="max-w-3xl p-5 sm:p-8"><form action={saveSettings} className="space-y-7"><div><h2 className="font-display text-2xl">Contact</h2><div className="mt-5 grid gap-5 sm:grid-cols-2"><div><label className={labelClass} htmlFor="whatsapp">WhatsApp</label><input className={inputClass} id="whatsapp" name="whatsapp" type="tel" defaultValue={settings?.whatsapp ?? ""} placeholder="+212 6…" /></div><div><label className={labelClass} htmlFor="phone">Téléphone</label><input className={inputClass} id="phone" name="phone" type="tel" defaultValue={settings?.phone ?? ""} /></div><div className="sm:col-span-2"><label className={labelClass} htmlFor="address">Adresse</label><textarea className={`${inputClass} min-h-24 py-3`} id="address" name="address" defaultValue={settings?.address ?? ""}/></div></div></div><div className="border-t border-stone pt-7"><h2 className="font-display text-2xl">Livraison</h2><div className="mt-5 grid gap-5 sm:grid-cols-2"><div><label className={labelClass} htmlFor="delivery_fee">Frais de livraison (MAD)</label><input className={inputClass} id="delivery_fee" name="delivery_fee" type="number" min="0" step="0.01" defaultValue={settings?.delivery_fee ?? 0}/></div><div><label className={labelClass} htmlFor="free_delivery_from">Livraison offerte dès (MAD)</label><input className={inputClass} id="free_delivery_from" name="free_delivery_from" type="number" min="0" step="0.01" defaultValue={settings?.free_delivery_from ?? ""}/></div></div></div><div className="flex justify-end border-t border-stone pt-6"><button className={primaryButtonClass}>Enregistrer les paramètres</button></div></form></Panel></>;
}

