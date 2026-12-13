"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";

import LanguageSwitch from "@/components/language-switch";
import { usePreferences } from "@/components/preferences";
import VerseCard from "@/components/verse-card";
import { downloadBlob } from "@/lib/share";
import type { Verse } from "@/lib/verse-types";

interface VerseCardStudioProps {
  verse: Verse;
  publisher: string;
}

/**
 * Verse-card studio: renders the branded card and exports it as a PNG
 * via SVG foreignObject rasterisation (no extra dependency).
 */
export default function VerseCardStudio({ verse, publisher }: VerseCardStudioProps) {
  const { language } = usePreferences();
  const cardRef = useRef<HTMLElement | null>(null);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");

  const exportPng = useCallback(async () => {
    const node = cardRef.current;
    if (!node || exporting) return;
    setExporting(true);
    setError("");

    try {
      const rect = node.getBoundingClientRect();
      const width = Math.ceil(rect.width) || 448;
      const height = Math.ceil(rect.height) || 560;
      const clone = node.cloneNode(true) as HTMLElement;
      clone.style.width = `${width}px`;
      clone.style.height = `${height}px`;
      clone.style.margin = "0";

      const xml = new XMLSerializer().serializeToString(clone);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml">${xml}</div></foreignObject></svg>`;
      const svgUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));

      const image = new Image();
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("Could not render the verse card image."));
        image.src = svgUrl;
      });

      const scale = 3;
      const canvas = document.createElement("canvas");
      canvas.width = width * scale;
      canvas.height = height * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas is unavailable in this browser.");
      ctx.fillStyle = "#111a2b";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.scale(scale, scale);
      ctx.drawImage(image, 0, 0, width, height);
      URL.revokeObjectURL(svgUrl);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );
      if (!blob) throw new Error("Could not create the PNG file.");
      downloadBlob(blob, `vedora-gita-${verse.ref}.png`);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Could not export the verse card. Please try again.",
      );
    } finally {
      setExporting(false);
    }
  }, [exporting, verse.ref]);

  return (
    <div>
      <VerseCard verse={verse} language={language} cardRef={cardRef} />

      <p className="mx-auto mt-3 w-full max-w-md text-xs leading-5 text-faint">
        Text &amp; translation: {publisher}. Exported PNGs keep the verse,
        reference and Vedora branding.
      </p>

      <div className="mt-6 flex flex-col items-center gap-4">
        <LanguageSwitch variant="full" />
        <button
          type="button"
          onClick={() => void exportPng()}
          disabled={exporting}
          className="inline-flex min-h-12 w-full max-w-md cursor-pointer items-center justify-center rounded-full bg-gold px-6 text-[11px] font-bold tracking-[0.14em] text-surface transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
        >
          {exporting ? "PREPARING CARD…" : "↗ DOWNLOAD PNG"}
        </button>
        {error && (
          <p role="alert" className="max-w-md text-center text-sm text-saffron">
            {error}
          </p>
        )}
        <p className="max-w-sm text-center text-xs leading-5 text-faint">
          Exports a high-quality PNG. Share it to messages, social apps, or save
          it to your device.
        </p>
        <Link
          href={`/verse/${verse.ref}`}
          className="text-[11px] font-semibold tracking-[0.14em] text-gold underline-offset-4 hover:underline"
        >
          ← BACK TO VERSE {verse.ref}
        </Link>
      </div>
    </div>
  );
}
