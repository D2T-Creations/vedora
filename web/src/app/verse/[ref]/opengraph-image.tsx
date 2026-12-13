import { ImageResponse } from "next/og";

import { getAllVerses, getVerseByReference } from "@/lib/gita";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ ref: string }> };

export function generateStaticParams() {
  return getAllVerses().map((verse) => ({ ref: verse.ref }));
}

export const alt = "Bhagavad Gita verse card · Vedora";

export default async function Image({ params }: Props) {
  const { ref } = await params;
  const verse = getVerseByReference(ref);

  if (!verse) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#080d19",
            color: "#f5e8d0",
            fontFamily: "Georgia, serif",
            fontSize: 48,
          }}
        >
          Verse not found · Vedora
        </div>
      ),
      { ...size },
    );
  }

  const sanskritPreview = verse.sanskrit.replace(/\n/g, " ").slice(0, 140);
  const meaningPreview =
    verse.english.length > 180 ? `${verse.english.slice(0, 177)}…` : verse.english;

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
          background: "#111a2b",
          border: "6px solid #665338",
          color: "#f5e8d0",
          fontFamily: "Georgia, serif",
          padding: "56px 72px",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", fontSize: 52, color: "#d4af70" }}>ॐ</div>
        <div
          style={{
            display: "flex",
            marginTop: 10,
            fontSize: 20,
            letterSpacing: 6,
            color: "#d4af70",
            fontFamily: "sans-serif",
          }}
        >
          THE BHAGAVAD GITA
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 34,
            lineHeight: 1.45,
            maxWidth: 1000,
          }}
        >
          {sanskritPreview}
        </div>
        <div
          style={{
            marginTop: 24,
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#d4af70",
            fontSize: 22,
          }}
        >
          <div style={{ width: 64, height: 2, background: "#665338" }} />
          <div style={{ display: "flex" }}>·</div>
          <div style={{ width: 64, height: 2, background: "#665338" }} />
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 22,
            fontSize: 26,
            lineHeight: 1.45,
            color: "#e1e6ef",
            maxWidth: 980,
            fontFamily: "sans-serif",
          }}
        >
          {meaningPreview}
        </div>
        <div
          style={{
            marginTop: 30,
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            borderTop: "2px solid #29344a",
            paddingTop: 20,
            fontFamily: "sans-serif",
          }}
        >
          <div style={{ display: "flex", fontSize: 18, letterSpacing: 3, color: "#d4af70" }}>
            BHAGAVAD GITA · {verse.ref}
          </div>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 4, color: "#f5e8d0" }}>
            VEDORA
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
