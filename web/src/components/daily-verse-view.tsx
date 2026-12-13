"use client";

import Link from "next/link";

import LanguageSwitch from "@/components/language-switch";
import Ornament from "@/components/ornament";
import SaveButton from "@/components/save-button";
import ShareButton from "@/components/share-button";
import { usePreferences } from "@/components/preferences";
import { verseMeaning } from "@/lib/reading";
import type { Verse } from "@/lib/verse-types";

interface DailyVerseViewProps {
  verse: Verse;
  chapterTitle?: string;
  speakerLabel: string;
  dateLabel: string;
  publisher: string;
  sourceUrl: string;
}

export default function DailyVerseView({
  verse,
  chapterTitle,
  speakerLabel,
  dateLabel,
  publisher,
  sourceUrl,
}: DailyVerseViewProps) {
  const { language } = usePreferences();

  return (
    <div className="mx-auto w-full max-w-3xl">
      <section
        aria-label={`Daily verse, Bhagavad Gita ${verse.ref}`}
        className="animate-rise rounded-3xl border border-border bg-surface px-6 py-10 text-center shadow-2xl shadow-black/40 sm:px-10"
      >
        <p className="text-[10px] font-semibold tracking-[0.22em] text-saffron">
          A LITTLE WISDOM FOR TODAY
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Your daily verse.
        </h1>
        <p className="mt-2 text-sm text-muted">{dateLabel}</p>

        <Ornament className="my-7" />

        <p className="text-[11px] font-semibold tracking-[0.18em] text-saffron">
          BHAGAVAD GITA · {verse.ref}
        </p>
        {chapterTitle && <p className="mt-1.5 text-sm text-muted">{chapterTitle}</p>}
        <p className="mt-1 text-xs tracking-[0.14em] text-faint uppercase">
          {speakerLabel} speaks
        </p>

        <p lang="sa" className="verse-sanskrit mx-auto mt-7 max-w-xl font-deva text-cream">
          {verse.sanskrit}
        </p>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#8994a8] italic">
          {verse.iast}
        </p>
      </section>

      <section aria-label="Daily verse meaning" className="mt-8 px-1">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-saffron">
            REFLECT ON THIS
          </p>
          <LanguageSwitch variant="full" />
        </div>
        <p
          lang={language === "hindi" ? "hi" : "en"}
          className="verse-meaning mt-4 text-[#e1e6ef]"
        >
          {verseMeaning(verse, language)}
        </p>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <SaveButton refValue={verse.ref} variant="pill" />
          <ShareButton
            verse={verse}
            publisher={publisher}
            sourceUrl={sourceUrl}
            variant="pill"
          />
        </div>

        <Link
          href={`/verse/${verse.ref}`}
          className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-elevated px-6 text-[11px] font-bold tracking-[0.14em] text-text transition-colors hover:bg-border-soft"
        >
          READ FULL VERSE <span aria-hidden="true" className="ml-2 text-saffron">→</span>
        </Link>

        <p className="mt-5 text-center text-[11px] text-faint">Source: {publisher}</p>
      </section>
    </div>
  );
}
