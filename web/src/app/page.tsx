import type { Metadata } from "next";

import FeedStatsBar from "@/components/feed-stats";
import ReelsFeed from "@/components/reels-feed";
import { getFeedTotal, getFeedWindow } from "@/lib/gita";

export const metadata: Metadata = {
  title: "Vedora — Bhagavad Gita, one verse at a time",
  description:
    "A calm reels-style feed of all 700 Bhagavad Gita verses in Sanskrit with English and Hindi meanings. Scroll, use arrow keys, resume where you left off — no account needed.",
};

export default function HomePage() {
  const total = getFeedTotal();
  // Server renders ONLY the first window (6 cards). The client pager
  // fetches bounded windows from /api/feed as you move — like reels,
  // never all 700 up front. Resume: client jumps to last-read on mount.
  const initialItems = getFeedWindow(0).map((item) => ({
    verse: item.verse,
    index: item.index,
    chapterEnglish: item.chapterEnglish,
  }));

  return (
    <main className="flex flex-1 flex-col">
      <div className="px-5 pt-8 pb-2 text-center sm:px-8">
        <p className="text-[10px] font-semibold tracking-[0.24em] text-saffron">
          A MOMENT OF STILLNESS
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Wisdom, one verse at a time.
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          Scroll through all 700 verses in canonical order. Your place, saved
          verses, streak and daily goal are remembered on this device.
        </p>
      </div>

      <div className="pt-4 pb-2">
        <FeedStatsBar />
      </div>

      <ReelsFeed initialItems={initialItems} initialIndex={0} total={total} />
    </main>
  );
}
