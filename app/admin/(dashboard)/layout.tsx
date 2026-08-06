import { redirect } from "next/navigation";
import { AdminSetup } from "@/components/admin/AdminSetup";
import { AdminShell } from "@/components/admin/AdminShell";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) return <AdminSetup />;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") {
    await supabase.auth.signOut();
    redirect("/admin/login?error=unauthorized");
  }
  const { count: alertCount } = await supabase.from("products").select("*", { count: "exact", head: true }).lte("stock", 5).eq("is_active", true);
  return <AdminShell email={user.email ?? "Administrateur"} alertCount={alertCount ?? 0}>{children}</AdminShell>;
}
