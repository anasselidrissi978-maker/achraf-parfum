import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trouver votre parfum",
  description:
    "Répondez à quelques questions simples pour trouver le parfum Achraf Parfum qui correspond à vos goûts.",
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
