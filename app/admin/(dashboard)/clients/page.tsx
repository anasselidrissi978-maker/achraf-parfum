import { ClientsTable } from "@/components/admin/ClientsTable";
import { PageHeader } from "@/components/admin/AdminUI";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function ClientsPage() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data: clients } = await supabase.from("customers").select("*, orders(total, created_at)").order("created_at", { ascending: false });
  return <><PageHeader eyebrow="Relations" title="Clients" description="Valeur, coordonnées et historique de chaque relation client." /><ClientsTable clients={clients ?? []} /></>;
}
