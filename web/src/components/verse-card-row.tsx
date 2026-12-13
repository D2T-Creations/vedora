import Link from "next/link";

import { getChapterByNumber } from "@/lib/gita";
import type { Verse } from "@/lib/verse-types";
import ClientVerseCard from "@/components/client-verse-card";

interface VerseCardRowProps {
  verse: Verse;
  index: number;
}

/** Server-rendered feed card shell; interactivity lives in ClientVerseCard. */
export default function VerseCardRow({ verse, index }: VerseCardRowProps) {
  const chapter = getChapterByNumber(verse.chapter);
  const counter = `${String(index + 1).padStart(3, "0")} / 700`;

  return (
    <section
      data-verse-ref={verse.ref}
      aria-label={`Bhagavad Gita verse ${verse.ref}`}
      className="flex h-full snap-start snap-always items-stretch justify-center px-4 pt-4 pb-2 sm:px-6"
    >
      <div className="relative flex w-full max-w-3xl flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface px-5 py-6 shadow-2xl shadow-black/40 sm:px-9 sm:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-saffron/10 to-transparent"
        />

        <div className="relative flex items-center justify-between">
          <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-gold">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-saffron" />
            BHAGAVAD GITA
          </p>
          <p className="text-[11px] font-medium tracking-[0.14em] text-faint">
            {counter}
          </p>
        </div>

        <div className="relative py-6 text-center sm:py-8">
          <p className="text-[11px] font-medium tracking-[0.18em] text-muted uppercase">
            Chapter {verse.chapter} · {chapter?.english ?? "The Gita"}
          </p>
          <Link
            href={`/verse/${verse.ref}`}
            className="mt-2 inline-block text-sm font-semibold tracking-[0.14em] text-saffron underline-offset-4 hover:underline"
          >
            VERSE {verse.ref} · VIEW DETAILS
          </Link>

          <div aria-hidden="true" className="my-7 flex items-center justify-center gap-3 sm:my-8">
            <span className="h-px w-10 bg-gold-dim" />
            <span className="text-xs text-gold">✦</span>
            <span className="h-px w-10 bg-gold-dim" />
          </div>

          <p lang="sa" className="verse-sanskrit px-2 font-deva text-cream">
            {verse.sanskrit}
          </p>
          <p className="mx-auto mt-5 max-w-xl text-[13px] leading-6 text-[#8994a8] italic">
            {verse.iast}
          </p>

          <div className="mx-auto mt-8 max-w-xl border-t border-border-soft pt-6">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-saffron">
              MEANING
            </p>
            <ClientVerseCard verse={verse} />
          </div>
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <p className="text-[10px] font-medium tracking-[0.16em] text-faint uppercase">
            {verse.speaker} speaks
          </p>
          <p aria-hidden="true" className="text-faint">
            ↓
          </p>
        </div>
      </div>
    </section>
  );
}
