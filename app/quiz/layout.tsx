import type { Metadata } from "next";
import { pageLocale } from "@/lib/server-locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await pageLocale();
  return locale === "ar"
    ? {
        title: "اعثر على عطرك",
        description: "أجب عن ثلاثة أسئلة لاكتشاف عطور أشرف بارفان الأقرب إلى تفضيلاتك.",
      }
    : {
        title: "Trouver votre parfum",
        description: "Répondez à trois questions pour découvrir les parfums Achraf Parfum qui correspondent à vos goûts.",
      };
}

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
