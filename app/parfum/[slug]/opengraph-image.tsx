import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getHouse, getProduct } from "@/lib/catalog";
import { products } from "@/lib/catalog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Achraf Parfum";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

/** Image de partage propre à chaque parfum. */
export default async function ProductOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProduct(slug);
  const house = p ? getHouse(p.house) : undefined;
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
          background: "#0b241c",
          color: "#f3eee4",
          fontFamily: "Cormorant",
        }}
      >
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

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 80px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: 10,
              color: "#be9f60",
              textTransform: "uppercase",
            }}
          >
            {house?.name ?? "Achraf Parfum"}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 92,
              lineHeight: 1.02,
              marginTop: 22,
              color: "#f3eee4",
            }}
          >
            {p?.name ?? "Achraf Parfum"}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 30,
              marginTop: 24,
              color: "rgba(243,238,228,0.6)",
            }}
          >
            {p ? `${p.familyLabel} · ${p.concentrationLabel} · ${p.size} ml` : ""}
          </div>

          {p?.inspiredBy && (
            <div
              style={{
                display: "flex",
                fontSize: 27,
                fontStyle: "italic",
                marginTop: 30,
                color: "#e0cb99",
              }}
            >
              Dans l&apos;esprit de {p.inspiredBy}
            </div>
          )}

          <div
            style={{
              display: "flex",
              width: 220,
              minWidth: 220,
              height: 2,
              flexShrink: 0,
              background: "#be9f60",
              opacity: 0.65,
              marginTop: 44,
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 24,
              marginTop: 34,
            }}
          >
            <div style={{ display: "flex", fontSize: 52, color: "#f3eee4" }}>
              {p ? `${p.price} MAD` : ""}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 18,
                letterSpacing: 5,
                color: "rgba(243,238,228,0.42)",
              }}
            >
              ACHRAF PARFUM · CASABLANCA
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Cormorant", data: cormorant, style: "normal", weight: 400 }],
    },
  );
}
