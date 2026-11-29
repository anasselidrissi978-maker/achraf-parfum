import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type DeliveryTerms = { deliveryFee: number; freeDeliveryFrom: number | null };

export async function getPublicDeliveryTerms(): Promise<DeliveryTerms | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_delivery_terms");
  if (error || !data?.[0]) return null;
  const { delivery_fee, free_delivery_from } = data[0];
  return {
    deliveryFee: Number(delivery_fee),
    freeDeliveryFrom: free_delivery_from === null ? null : Number(free_delivery_from),
  };
}
