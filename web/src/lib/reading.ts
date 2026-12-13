import type { ReadingLanguage, Verse } from "@/lib/verse-types";

/** Pick one stable verse for a calendar date, consistently across devices. */
export function getDailyVerse(verses: Verse[], date: Date = new Date()): Verse | undefined {
  if (verses.length === 0) return undefined;

  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000,
  );
  const index = ((dayNumber % verses.length) + verses.length) % verses.length;
  return verses[index];
}

export function toLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export interface ReadingStats {
  todayCount: number;
  currentStreak: number;
  bestStreak: number;
  totalReadingDays: number;
}

export function calculateReadingStats(
  activityDates: string[],
  today: string,
  todayCount = 0,
): ReadingStats {
  const dates = [...new Set(activityDates)].sort((a, b) => b.localeCompare(a));
  const dateSet = new Set(dates);
  const yesterdayDate = new Date(`${today}T00:00:00`);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = toLocalDateKey(yesterdayDate);

  let currentStreak = 0;
  let cursor = dateSet.has(today) ? today : yesterday;
  while (dateSet.has(cursor)) {
    currentStreak += 1;
    const previous = new Date(`${cursor}T00:00:00`);
    previous.setDate(previous.getDate() - 1);
    cursor = toLocalDateKey(previous);
  }

  let bestStreak = 0;
  let runningStreak = 0;
  let previousDate: Date | undefined;
  for (const date of [...dates].reverse()) {
    const currentDate = new Date(`${date}T00:00:00`);
    const gap = previousDate
      ? Math.round((currentDate.getTime() - previousDate.getTime()) / 86_400_000)
      : 0;
    runningStreak = !previousDate || gap === 1 ? runningStreak + 1 : 1;
    bestStreak = Math.max(bestStreak, runningStreak);
    previousDate = currentDate;
  }

  return { todayCount, currentStreak, bestStreak, totalReadingDays: dates.length };
}

/** Selected-language meaning for a verse. */
export function verseMeaning(verse: Verse, language: ReadingLanguage): string {
  return language === "english" ? verse.english : verse.hindi;
}
