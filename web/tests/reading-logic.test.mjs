// @ts-check
// Mirrors web/src/lib/reading.ts + audio.ts pure logic (keep in sync manually).
import assert from "node:assert/strict";
import test from "node:test";

function getDailyVerse(verses, date = new Date()) {
  if (verses.length === 0) return undefined;
  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000,
  );
  const index = ((dayNumber % verses.length) + verses.length) % verses.length;
  return verses[index];
}

function toLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function calculateReadingStats(activityDates, today, todayCount = 0) {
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
  let previousDate;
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

function getChapterRecitationUrl(chapter, baseUrl) {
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

test("daily verse is deterministic per date and varies across dates", () => {
  const verses = Array.from({ length: 700 }, (_, i) => i);
  const a = getDailyVerse(verses, new Date(2026, 11, 14));
  const b = getDailyVerse(verses, new Date(2026, 11, 14));
  const c = getDailyVerse(verses, new Date(2026, 11, 15));
  assert.equal(a, b);
  assert.notEqual(a, c);
  assert.equal(getDailyVerse([], new Date()), undefined);
});

test("toLocalDateKey pads month and day", () => {
  assert.equal(toLocalDateKey(new Date(2026, 0, 5)), "2026-01-05");
  assert.equal(toLocalDateKey(new Date(2026, 11, 14)), "2026-12-14");
});

test("reading stats count current and best streaks", () => {
  const stats = calculateReadingStats(
    ["2026-12-14", "2026-12-13", "2026-12-12", "2026-12-10"],
    "2026-12-14",
    3,
  );
  assert.deepEqual(stats, {
    todayCount: 3,
    currentStreak: 3,
    bestStreak: 3,
    totalReadingDays: 4,
  });
});

test("reading stats keep streak alive from yesterday, reset after a gap", () => {
  const alive = calculateReadingStats(["2026-12-13"], "2026-12-14", 0);
  assert.equal(alive.currentStreak, 1);
  const dead = calculateReadingStats(["2026-12-10"], "2026-12-14", 0);
  assert.equal(dead.currentStreak, 0);
  assert.equal(dead.bestStreak, 1);
});

test("recitation URL requires https and chapter 1-18", () => {
  assert.equal(getChapterRecitationUrl(2, undefined), null);
  assert.equal(getChapterRecitationUrl(2, "http://example.com/audio"), null);
  assert.equal(getChapterRecitationUrl(19, "https://example.com/audio"), null);
  assert.equal(
    getChapterRecitationUrl(2, "https://example.com/audio/"),
    "https://example.com/audio/chapter-2.mp3",
  );
});
