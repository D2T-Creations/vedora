import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { Suspense } from "react";

import DailyVerseView from "@/components/daily-verse-view";
import { getAllVerses, getChapterByNumber, getGitaCorpusMetadata, speakerLabel } from "@/lib/gita";
import { getDailyVerse } from "@/lib/reading";

export const metadata: Metadata = {
  title: "Daily verse",
  description:
    "Today's Bhagavad Gita verse in Sanskrit with English and Hindi meanings — the same verse all day, on every device.",
};

function formatDateLabel(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

async function DailyVerseSection() {
  await connection();
  const now = new Date();
  const verse = getDailyVerse(getAllVerses(), now);
  const source = getGitaCorpusMetadata();

  if (!verse) {
    return <p className="text-base text-muted">Daily verse unavailable.</p>;
  }

  const chapter = getChapterByNumber(verse.chapter);

  return (
    <DailyVerseView
      verse={verse}
      chapterTitle={chapter?.english}
      dateLabel={formatDateLabel(now)}
      speakerLabel={speakerLabel(verse.speaker)}
      publisher={source.publisher}
      sourceUrl={source.sourceUrl}
    />
  );
}

function DailyFallback() {
  return (
    <div aria-busy="true" className="animate-shimmer space-y-4">
      <p className="sr-only">Loading today&apos;s verse…</p>
      <div className="h-72 rounded-3xl bg-surface" />
      <div className="h-24 rounded-2xl bg-surface" />
    </div>
  );
}

export default function DailyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/"
        className="inline-block pb-6 text-[11px] font-semibold tracking-[0.16em] text-gold underline-offset-4 hover:underline"
      >
        ‹ BACK TO FEED
      </Link>
      <Suspense fallback={<DailyFallback />}>
        <DailyVerseSection />
      </Suspense>
    </main>
  );
}
