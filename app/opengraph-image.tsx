import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/nav";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE.name} — ${SITE.tagline}`;

/** Image de partage par défaut. */
export default async function OpenGraphImage() {
  const cormorant = await readFile(
    join(process.cwd(), "public/fonts/cormorant-og.ttf"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b241c",
          color: "#f3eee4",
          fontFamily: "Cormorant",
          position: "relative",
        }}
      >
        {/* Filet doré supérieur */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "#be9f60",
          }}
        />

        <svg width="76" height="42" viewBox="0 0 40 22" fill="#be9f60">
          <path d="M3 6.6 9.6 13 20 2.4 30.4 13 37 6.6v11.9c0 .6-.5 1.1-1.1 1.1H4.1c-.6 0-1.1-.5-1.1-1.1Z" />
          <circle cx="3" cy="4.8" r="2.4" />
          <circle cx="37" cy="4.8" r="2.4" />
          <circle cx="20" cy="2" r="2" />
        </svg>

        <div
          style={{
            display: "flex",
            fontSize: 76,
            letterSpacing: 18,
            marginTop: 34,
            color: "#f3eee4",
          }}
        >
          ACHRAF
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 22,
            marginTop: 10,
            color: "rgba(243,238,228,0.6)",
          }}
        >
          PARFUM
        </div>

        <div
          style={{
            display: "flex",
            width: 260,
            minWidth: 260,
            height: 2,
            flexShrink: 0,
            background: "#be9f60",
            opacity: 0.65,
            marginTop: 46,
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontStyle: "italic",
            marginTop: 44,
            color: "#e0cb99",
            textAlign: "center",
          }}
        >
          Votre parfum, la couronne de votre élégance
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 17,
            letterSpacing: 6,
            marginTop: 40,
            color: "rgba(243,238,228,0.42)",
          }}
        >
          CASABLANCA · LIVRAISON PARTOUT AU MAROC
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Cormorant", data: cormorant, style: "normal", weight: 400 }],
    },
  );
}
