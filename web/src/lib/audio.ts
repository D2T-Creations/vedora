/**
 * Chapter recordings are hosted separately from the app bundle. Only configure
 * this base URL after the recordings and their redistribution rights are verified.
 * Expected file names: chapter-1.mp3 ... chapter-18.mp3.
 * Set NEXT_PUBLIC_GITA_AUDIO_BASE_URL (https only) to enable playback.
 */
export function getChapterRecitationUrl(
  chapter: number,
  baseUrl = process.env.NEXT_PUBLIC_GITA_AUDIO_BASE_URL,
): string | null {
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > 18 || !baseUrl?.trim())
    return null;

  try {
    const base = new URL(baseUrl.trim());
    if (base.protocol !== "https:") return null;
    return new URL(`chapter-${chapter}.mp3`, `${base.toString().replace(/\/$/, "")}/`).toString();
  } catch {
    return null;
  }
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const wholeSeconds = Math.floor(seconds);
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, "0")}`;
}
