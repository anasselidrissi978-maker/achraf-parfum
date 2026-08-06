import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon — blason officiel Achraf Parfum sur fond vert forêt. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b241c",
        }}
      >
        <svg width="54" height="60" viewBox="0 0 104 120" fill="none">
          <path d="M52 4 100 32v56L52 116 4 88V32Z" fill="#f3eee4" stroke="#be9f60" strokeWidth="5" />
          <path d="M52 13 92 36v48L52 107 12 84V36Z" stroke="#be9f60" strokeWidth="2" opacity=".7" />
          <g transform="translate(30 31) scale(1.1)" fill="#be9f60">
            <path d="M3 6.6 9.6 13 20 2.4 30.4 13 37 6.6v11.9c0 .6-.5 1.1-1.1 1.1H4.1c-.6 0-1.1-.5-1.1-1.1Z" />
            <circle cx="3" cy="4.8" r="2.4" />
            <circle cx="37" cy="4.8" r="2.4" />
            <circle cx="20" cy="2" r="2" />
          </g>
          <path d="M35 96 52 53 69 96M41 82h22" stroke="#0b241c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  );
}
