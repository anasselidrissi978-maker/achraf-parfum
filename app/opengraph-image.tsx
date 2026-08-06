import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Achraf Parfum et la collection IBRAQ";

/** Image de partage par défaut. */
export default async function OpenGraphImage() {
  const [cormorant, scene, frenchTobacco, blueDiamond] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/cormorant-og.ttf")),
    readFile(join(process.cwd(), "public/img/hero/ibraq-scene-desktop.jpg")),
    readFile(join(process.cwd(), "public/img/ibraq/french-tobacco-cutout.png")),
    readFile(join(process.cwd(), "public/img/ibraq/blue-diamond-cutout.png")),
  ]);

  const sceneUrl = `data:image/jpeg;base64,${scene.toString("base64")}`;
  const frenchTobaccoUrl = `data:image/png;base64,${frenchTobacco.toString("base64")}`;
  const blueDiamondUrl = `data:image/png;base64,${blueDiamond.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundImage: `url(${sceneUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#0b241c",
          fontFamily: "Cormorant",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: "linear-gradient(90deg, rgba(248,237,218,.94) 0%, rgba(248,237,218,.82) 38%, rgba(248,237,218,.08) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "#be9f60",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 72,
            top: 92,
            display: "flex",
            flexDirection: "column",
            width: 510,
          }}
        >
          <div style={{ display: "flex", fontSize: 62, letterSpacing: 10 }}>IBRAQ</div>
          <div style={{ display: "flex", width: 90, height: 2, marginTop: 22, background: "#be9f60" }} />
          <div style={{ display: "flex", marginTop: 28, fontSize: 54, lineHeight: 1.02 }}>
            Votre parfum, votre couronne d&apos;élégance
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 23, color: "#9b7541" }}>
            Achraf Parfum · Livraison partout au Maroc
          </div>
        </div>
        <img src={frenchTobaccoUrl} alt="" width="410" height="410" style={{ position: "absolute", right: 205, bottom: -15, objectFit: "contain" }} />
        <img src={blueDiamondUrl} alt="" width="310" height="310" style={{ position: "absolute", right: 6, bottom: -4, objectFit: "contain" }} />
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Cormorant", data: cormorant, style: "normal", weight: 400 }],
    },
  );
}
