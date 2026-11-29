import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type DeliveryTerms = { casablancaFee: number; outsideFee: number; freeFromItems: number };

export async function getPublicDeliveryTerms(): Promise<DeliveryTerms | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_delivery_terms");
  if (error || !data?.[0]) return null;
  const { casablanca_fee, outside_fee, free_from_items } = data[0] as unknown as {
    casablanca_fee: number; outside_fee: number; free_from_items: number;
  };
  return {
    casablancaFee: Number(casablanca_fee),
    outsideFee: Number(outside_fee),
    freeFromItems: Number(free_from_items),
  };
}
