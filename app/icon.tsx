import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon — monogramme couronne sur fond vert forêt. */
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
        <svg width="42" height="24" viewBox="0 0 40 22" fill="#be9f60">
          <path d="M3 6.6 9.6 13 20 2.4 30.4 13 37 6.6v11.9c0 .6-.5 1.1-1.1 1.1H4.1c-.6 0-1.1-.5-1.1-1.1Z" />
          <circle cx="3" cy="4.8" r="2.4" />
          <circle cx="37" cy="4.8" r="2.4" />
          <circle cx="20" cy="2" r="2" />
        </svg>
      </div>
    ),
    size,
  );
}
