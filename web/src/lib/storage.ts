"use client";

import type { ReadingLanguage } from "@/lib/verse-types";

const SAVED_KEY = "vedora-web:saved";
const ACTIVITY_KEY = "vedora-web:activity";
const GOAL_KEY = "vedora-web:daily-goal";
const LAST_READ_KEY = "vedora-web:last-read";
const LANGUAGE_KEY = "vedora-web:language";

/**
 * Browser-local persistence mirroring the mobile app's SQLite store.
 * Every accessor is defensive: storage may be unavailable (private
 * browsing, quota) and must never break reading.
 */
function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Reading continues without persistence.
  }
}

/** Saved verse refs, most recently saved first. */
export function getSavedVerseRefs(): string[] {
  const refs = readJson<string[]>(SAVED_KEY, []);
  return Array.isArray(refs) ? refs.filter((ref) => typeof ref === "string") : [];
}

/** Toggle a bookmark. Returns the new saved state. */
export function toggleSavedVerse(reference: string): boolean {
  const refs = getSavedVerseRefs();
  const index = refs.indexOf(reference);
  if (index >= 0) {
    refs.splice(index, 1);
    writeJson(SAVED_KEY, refs);
    return false;
  }
  refs.unshift(reference);
  writeJson(SAVED_KEY, refs);
  return true;
}

export function isVerseSaved(reference: string): boolean {
  return getSavedVerseRefs().includes(reference);
}

/** Map of local date key -> distinct verse refs read that day. */
export function getReadingActivity(): Record<string, string[]> {
  const activity = readJson<Record<string, string[]>>(ACTIVITY_KEY, {});
  return activity && typeof activity === "object" ? activity : {};
}

/** Distinct local date keys with any reading activity. */
export function getReadingActivityDates(): string[] {
  return Object.keys(getReadingActivity());
}

/** Record that a verse was read on a local date (idempotent per day). */
export function recordReadVerse(reference: string, activityDate: string): void {
  const activity = getReadingActivity();
  const refs = activity[activityDate] ?? [];
  if (!refs.includes(reference)) {
    refs.push(reference);
    activity[activityDate] = refs;
    writeJson(ACTIVITY_KEY, activity);
  }
}

export function getTodayReadVerseCount(activityDate: string): number {
  return getReadingActivity()[activityDate]?.length ?? 0;
}

export function getDailyReadingGoal(): number {
  const goal = readJson<number>(GOAL_KEY, 1);
  if (typeof goal !== "number" || !Number.isFinite(goal)) return 1;
  return Math.min(10, Math.max(1, Math.round(goal)));
}

export function saveDailyReadingGoal(goal: number): void {
  writeJson(GOAL_KEY, Math.min(10, Math.max(1, Math.round(goal))));
}

export function getLastReadVerseRef(): string | null {
  const ref = readJson<string | null>(LAST_READ_KEY, null);
  return typeof ref === "string" ? ref : null;
}

export function saveLastReadVerseRef(reference: string): void {
  writeJson(LAST_READ_KEY, reference);
}

export function getPreferredLanguage(): ReadingLanguage {
  return readJson<ReadingLanguage>(LANGUAGE_KEY, "english") === "hindi"
    ? "hindi"
    : "english";
}

export function savePreferredLanguage(language: ReadingLanguage): void {
  writeJson(LANGUAGE_KEY, language);
}

export type TextScale = "sm" | "md" | "lg";

const TEXT_SCALE_KEY = "vedora-web:text-size";

export function getTextScale(): TextScale {
  const scale = readJson<TextScale>(TEXT_SCALE_KEY, "md");
  return scale === "sm" || scale === "lg" ? scale : "md";
}

export function saveTextScale(scale: TextScale): void {
  writeJson(TEXT_SCALE_KEY, scale);
}
