import type { Verse } from '@/src/types/verse';

/** Pick one stable verse for a calendar date, consistently across devices. */
export function getDailyVerse(verses: Verse[], date: Date = new Date()): Verse | undefined {
  if (verses.length === 0) return undefined;

  const dayNumber = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  const index = ((dayNumber % verses.length) + verses.length) % verses.length;
  return verses[index];
}