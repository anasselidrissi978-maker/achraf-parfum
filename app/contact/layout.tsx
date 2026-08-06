import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Achraf Parfum à Casablanca pour un conseil parfum, une disponibilité ou le suivi de votre commande.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
