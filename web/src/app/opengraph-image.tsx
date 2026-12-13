import { ImageResponse } from "next/og";

export const alt = "Vedora — Bhagavad Gita, one verse at a time";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "#080d19",
          color: "#f5e8d0",
          fontFamily: "Georgia, serif",
          padding: "64px",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 8, color: "#d4af70" }}>
          THE BHAGAVAD GITA
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 64,
            lineHeight: 1.25,
            maxWidth: 980,
          }}
        >
          Wisdom, one verse at a time.
        </div>
        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#d4af70",
            fontSize: 28,
          }}
        >
          <div style={{ width: 80, height: 2, background: "#665338" }} />
          <div style={{ display: "flex" }}>·</div>
          <div style={{ width: 80, height: 2, background: "#665338" }} />
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#e9a23b" }}>
          vedora.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 10,
            fontSize: 18,
            letterSpacing: 4,
            color: "#718099",
            fontFamily: "sans-serif",
          }}
        >
          ANCIENT WISDOM. EVERYDAY CLARITY.
        </div>
      </div>
    ),
    { ...size },
  );
}
