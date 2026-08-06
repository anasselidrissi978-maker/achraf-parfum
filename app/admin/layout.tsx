import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administration · Achraf Parfum",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-root" dir="ltr">{children}</div>;
}

