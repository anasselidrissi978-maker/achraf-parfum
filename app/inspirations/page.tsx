import { redirect } from "next/navigation";
import { localePath } from "@/lib/locale";
import { pageLocale } from "@/lib/server-locale";

export default async function InspirationsPage() {
  const locale = await pageLocale();
  redirect(localePath(locale, "/boutique?inspiration=1"));
}
