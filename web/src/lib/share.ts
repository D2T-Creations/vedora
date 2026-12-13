import { verseMeaning } from "@/lib/reading";
import type { ReadingLanguage, Verse } from "@/lib/verse-types";

export type ShareResult = "shared" | "copied" | "cancelled" | "failed";

/** Plain-text verse message, matching the mobile app's share format. */
export function buildVerseShareText(
  verse: Verse,
  language: ReadingLanguage,
  publisher: string,
  sourceUrl: string,
): string {
  return [
    `Bhagavad Gita ${verse.ref}`,
    "",
    verse.sanskrit,
    verse.iast,
    "",
    verseMeaning(verse, language),
    "",
    `— ${publisher}`,
    sourceUrl,
    "",
    "Shared from Vedora",
  ].join("\n");
}

/** Share via Web Share API when available, otherwise copy to clipboard. */
export async function shareVerseText(
  title: string,
  text: string,
): Promise<ShareResult> {
  if (typeof navigator !== "undefined" && "share" in navigator) {
    try {
      await navigator.share({ title, text });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled";
      }
      // Fall through to clipboard on non-abort errors.
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    return "copied";
  } catch {
    return "failed";
  }
}

/** Download a blob (used by the verse-card PNG export). */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
