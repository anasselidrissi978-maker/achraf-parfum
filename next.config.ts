import type { NextConfig } from "next";

const localStoragePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = process.env.NODE_ENV === "development"
  ? [
      { protocol: "http", hostname: "127.0.0.1", port: "54321", pathname: "/storage/v1/object/public/**" },
      { protocol: "http", hostname: "localhost", port: "54321", pathname: "/storage/v1/object/public/**" },
    ]
  : [];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Fixe la racine du traçage de fichiers sur ce dépôt : évite que Next.js
  // ne remonte vers un dossier parent (utile en local si le poste de dev
  // contient d'autres projets Node au-dessus ; sans effet sur Vercel, qui
  // ne clone que ce dépôt).
  outputFileTracingRoot: __dirname,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920, 2560],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mvcmlaxgzbabueakbdga.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      ...localStoragePatterns,
    ],
  },
  experimental: { optimizePackageImports: ["motion"] },
};

export default nextConfig;
