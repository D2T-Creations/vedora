"use client";

import { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";

import { calculateReadingStats, toLocalDateKey } from "@/lib/reading";
import {
  getDailyReadingGoal,
  getReadingActivityDates,
  getTodayReadVerseCount,
  recordReadVerse,
  saveDailyReadingGoal,
} from "@/lib/storage";

interface FeedStats {
  todayCount: number;
  currentStreak: number;
  bestStreak: number;
}

const EMPTY_STATS: FeedStats = { todayCount: 0, currentStreak: 0, bestStreak: 0 };

let cachedStats: FeedStats = EMPTY_STATS;
let cachedStatsKey = "";

function readStats(): FeedStats {
  const today = toLocalDateKey();
  const activityDates = getReadingActivityDates();
  const todayCount = getTodayReadVerseCount(today);
  const key = `${today}|${activityDates.join(",")}|${todayCount}`;
  if (key !== cachedStatsKey) {
    cachedStatsKey = key;
    cachedStats = calculateReadingStats(activityDates, today, todayCount);
  }
  return cachedStats;
}

let cachedSavedCount = -1;
let cachedSavedCountRaw = "";

function readSavedCount(): number {
  let raw = "";
  try {
    raw = window.localStorage.getItem("vedora-web:saved") ?? "";
  } catch {
    raw = "";
  }
  if (raw !== cachedSavedCountRaw) {
    cachedSavedCountRaw = raw;
    try {
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      cachedSavedCount = Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      cachedSavedCount = 0;
    }
  }
  return cachedSavedCount;
}

const subscribeGoal = (onStoreChange: () => void) => {
  window.addEventListener("vedora:goal-changed", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("vedora:goal-changed", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
};

export default function FeedStatsBar() {
  const subscribeActivity = useCallback(
    (onStoreChange: () => void) => {
      const onVisible = () => {
        if (document.visibilityState === "visible") onStoreChange();
      };
      document.addEventListener("visibilitychange", onVisible);
      window.addEventListener("vedora:read-activity", onStoreChange);
      return () => {
        document.removeEventListener("visibilitychange", onVisible);
        window.removeEventListener("vedora:read-activity", onStoreChange);
      };
    },
    [],
  );
  const stats = useSyncExternalStore(subscribeActivity, readStats, () => EMPTY_STATS);

  const subscribeSaved = useCallback(
    (onStoreChange: () => void) => {
      window.addEventListener("vedora:saved-changed", onStoreChange);
      window.addEventListener("storage", onStoreChange);
      return () => {
        window.removeEventListener("vedora:saved-changed", onStoreChange);
        window.removeEventListener("storage", onStoreChange);
      };
    },
    [],
  );
  const savedCount = useSyncExternalStore(subscribeSaved, readSavedCount, () => 0);

  const goal = useSyncExternalStore(subscribeGoal, getDailyReadingGoal, () => 1);

  const changeGoal = useCallback((nextGoal: number) => {
    const clamped = Math.min(10, Math.max(1, nextGoal));
    saveDailyReadingGoal(clamped);
    window.dispatchEvent(new Event("vedora:goal-changed"));
  }, []);

  const goalPercent = Math.min(100, (stats.todayCount / Math.max(1, goal)) * 100);

  return (
    <div className="animate-rise px-4 sm:px-6">
      <div className="mx-auto grid w-full max-w-3xl grid-cols-[auto_1px_1fr] items-center gap-4 rounded-2xl border border-border bg-surface px-5 py-4 sm:gap-5">
        <div>
          <p className="text-xl font-semibold text-cream">
            <span aria-hidden="true">🔥</span>{" "}
            <span className="tabular-nums">{stats.currentStreak}</span>
          </p>
          <p className="mt-0.5 text-[9px] font-semibold tracking-[0.16em] text-faint">
            DAY STREAK
          </p>
          <p className="text-[11px] text-muted">Best: {stats.bestStreak}</p>
        </div>

        <div aria-hidden="true" className="h-full w-px bg-border-soft" />

        <div>
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm text-faint">
              <span className="text-base font-semibold text-cream tabular-nums">
                {stats.todayCount}/{goal}
              </span>{" "}
              TODAY
            </p>
            <p className="text-[10px] tracking-[0.14em] text-faint">
              {savedCount} SAVED
            </p>
          </div>

          <div className="mt-1.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => changeGoal(goal - 1)}
              disabled={goal <= 1}
              aria-label="Decrease daily verse goal"
              className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full bg-border-soft text-sm text-gold transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              −
            </button>
            <span className="text-[9px] font-medium tracking-[0.14em] text-faint">
              VERSE GOAL
            </span>
            <button
              type="button"
              onClick={() => changeGoal(goal + 1)}
              disabled={goal >= 10}
              aria-label="Increase daily verse goal"
              className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full bg-border-soft text-sm text-gold transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              +
            </button>
          </div>

          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={goal}
            aria-valuenow={Math.min(stats.todayCount, goal)}
            aria-label={`Verses read today: ${stats.todayCount} of ${goal} goal`}
            className="mt-2 h-1 overflow-hidden rounded-full bg-border-soft"
          >
            <div
              className="h-full rounded-full bg-saffron transition-[width] duration-500"
              style={{ width: `${goalPercent}%` }}
            />
          </div>

          <Link
            href="/daily"
            className="mt-2 inline-block text-[11px] font-semibold tracking-[0.12em] text-saffron underline-offset-4 hover:underline"
          >
            ✦ OPEN TODAY&apos;S VERSE →
          </Link>
        </div>
      </div>
    </div>
  );
}

/** Record a verse read today; exposed for the feed observer. */
export function recordVerseRead(reference: string): void {
  recordReadVerse(reference, toLocalDateKey());
}
