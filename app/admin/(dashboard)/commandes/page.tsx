import { OrdersTable } from "@/components/admin/OrdersTable";
import { PageHeader } from "@/components/admin/AdminUI";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function OrdersPage() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data: orders } = await supabase.from("orders").select("*, customers(full_name, phone)").order("created_at", { ascending: false });
  return <><PageHeader eyebrow="Ventes" title="Commandes" description="Suivez chaque commande, son règlement et son avancée jusqu’à la livraison." /><OrdersTable orders={orders ?? []} /></>;
}
