import type { Metadata } from "next";
import { pageLocale } from "@/lib/server-locale";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: await pageLocale() === "ar" ? "إتمام الطلب" : "Commande",
    robots: { index: false, follow: false },
  };
}

export default function CommandeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
