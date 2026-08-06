import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comparateur de parfums",
  robots: { index: false, follow: false },
};

export default function ComparateurLayout({ children }: { children: React.ReactNode }) {
  return children;
}
