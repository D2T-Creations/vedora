import type { Metadata } from "next";

import FeedObserver from "@/components/feed-observer";
import FeedResume from "@/components/feed-resume";
import FeedStatsBar from "@/components/feed-stats";
import VerseCardRow from "@/components/verse-card-row";
import { getAllVerses } from "@/lib/gita";

export const metadata: Metadata = {
  title: "Vedora — Bhagavad Gita, one verse at a time",
  description:
    "A calm vertical feed of all 700 Bhagavad Gita verses in Sanskrit with English and Hindi meanings. Resume where you left off — no account needed.",
};

export default function HomePage() {
  const verses = getAllVerses();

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

      <FeedObserver />
      <FeedResume />

      <div className="snap-feed h-[calc(100dvh-4rem)] min-h-[520px]">
        {verses.map((verse, index) => (
          <div key={verse.ref} className="h-full">
            <VerseCardRow verse={verse} index={index} />
          </div>
        ))}
        <div className="flex h-full snap-start snap-always flex-col items-center justify-center px-6 text-center">
          <p aria-hidden="true" className="text-3xl text-gold">
            ✦
          </p>
          <p className="mt-4 text-lg font-semibold text-text">
            You have reached the last verse.
          </p>
          <p className="mt-1 max-w-sm text-sm leading-6 text-muted">
            Bhagavad Gita 18.78 — the end of the conversation. Begin again
            anywhere with the chapter index.
          </p>
          <a
            href="#top"
            className="mt-6 inline-flex min-h-11 items-center rounded-full border border-gold-dim px-6 text-[11px] font-semibold tracking-[0.14em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
          >
            ↑ BACK TO 1.1
          </a>
        </div>
      </div>

      <p className="px-5 py-4 text-center text-[10px] font-medium tracking-[0.18em] text-faint">
        SCROLL FOR THE NEXT VERSE ↓
      </p>
    </main>
  );
}
