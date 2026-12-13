import type { Metadata } from "next";
import Link from "next/link";

import { getAllTerms, getGitaChapters } from "@/lib/gita";

export const metadata: Metadata = {
  title: "Chapters",
  description:
    "Explore all 18 chapters of the Bhagavad Gita — 700 verses in Sanskrit with English and Hindi meanings.",
};

export default function ChaptersPage() {
  const chapters = getGitaChapters();
  const terms = getAllTerms();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-saffron">
            EXPLORE THE WISDOM
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">18 chapters.</h1>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted">
            One timeless conversation between Krishna and Arjuna — 700 verses in
            canonical order.
          </p>
        </div>
        <Link
          href="/search"
          aria-label="Search all Bhagavad Gita verses"
          className="inline-flex size-12 items-center justify-center rounded-2xl border border-border-soft bg-elevated text-2xl text-gold transition-colors hover:border-gold-dim"
        >
          <span aria-hidden="true">⌕</span>
        </Link>
      </div>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {chapters.map((chapter) => (
          <li key={chapter.n}>
            <Link
              href={`/chapters/${chapter.n}`}
              className="group flex h-full min-h-24 items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-gold-dim"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-elevated text-sm font-bold text-gold">
                {String(chapter.n).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-semibold text-text">
                  {chapter.english}
                </span>
                <span lang="sa" className="mt-0.5 block truncate font-deva text-sm text-gold">
                  {chapter.sanskrit}
                </span>
                <span className="mt-1.5 block text-[9px] font-medium tracking-[0.16em] text-faint">
                  {chapter.verses} VERSES · CHAPTER {chapter.n}
                </span>
              </span>
              <span aria-hidden="true" className="text-2xl text-faint transition-transform group-hover:translate-x-0.5">
                ›
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-label="Topics and key terms" className="mt-14">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-saffron">
          KEY TERMS
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-text">
          Themes that recur across the Gita.
        </h2>
        <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
          Editorial topic tags from the corpus glossary — not an official
          theological classification. Open a theme to read every verse it marks.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {terms.map((term) => (
            <li key={term.slug}>
              <Link
                href={`/topics/${term.slug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-soft bg-surface px-4 text-sm text-cream transition-colors hover:border-gold-dim hover:bg-elevated"
              >
                <span lang="sa" className="font-deva text-gold">
                  {term.sanskrit}
                </span>
                <span>{term.english}</span>
                <span className="text-[10px] text-faint">{term.verses}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
