import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { VerseMeaningText } from "@/components/verse-meaning-text";
import {
  getChapterByNumber,
  getChapterVerses,
  getGitaChapters,
} from "@/lib/gita";

type Props = { params: Promise<{ chapter: string }> };

export function generateStaticParams() {
  return getGitaChapters().map((chapter) => ({ chapter: String(chapter.n) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter: raw } = await params;
  const chapter = getChapterByNumber(Number(raw));
  if (!chapter) return { title: "Chapter not found" };
  return {
    title: `Chapter ${chapter.n}: ${chapter.english}`,
    description: `Bhagavad Gita chapter ${chapter.n} (${chapter.iast}) — ${chapter.verses} verses in Sanskrit with English and Hindi meanings.`,
  };
}

export default async function ChapterDetailPage({ params }: Props) {
  const { chapter: raw } = await params;
  const chapterNumber = Number(raw);
  const chapter =
    Number.isInteger(chapterNumber) && chapterNumber >= 1 && chapterNumber <= 18
      ? getChapterByNumber(chapterNumber)
      : undefined;

  if (!chapter) notFound();

  const verses = getChapterVerses(chapter.n);
  const prevChapter = chapter.n > 1 ? chapter.n - 1 : undefined;
  const nextChapter = chapter.n < 18 ? chapter.n + 1 : undefined;

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/chapters"
        className="inline-block text-[11px] font-semibold tracking-[0.16em] text-gold underline-offset-4 hover:underline"
      >
        ‹ ALL CHAPTERS
      </Link>

      <p className="mt-8 text-[10px] font-semibold tracking-[0.2em] text-saffron">
        CHAPTER {String(chapter.n).padStart(2, "0")}
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">{chapter.english}</h1>
      <p lang="sa" className="mt-2 font-deva text-xl text-gold">
        {chapter.sanskrit}
      </p>
      <p className="mt-1 text-sm text-muted italic">{chapter.iast}</p>
      <p lang="hi" className="mt-1 font-hindi text-sm text-muted">
        {chapter.hindi}
      </p>
      <p className="mt-3 text-sm text-muted">
        {chapter.verses} verses · Select a verse to read its meaning.{" "}
        <a
          href={chapter.url}
          target="_blank"
          rel="noreferrer"
          className="text-gold underline-offset-4 hover:underline"
        >
          Source page ↗
        </a>
      </p>

      <ol className="mt-8 space-y-2.5">
        {verses.map((verse) => (
          <li key={verse.ref}>
            <Link
              href={`/verse/${verse.ref}`}
              className="group flex min-h-20 items-center gap-4 rounded-2xl border border-border bg-surface px-4 py-3.5 transition-colors hover:border-gold-dim"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-elevated text-xs font-bold text-gold">
                {String(verse.verse).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold tracking-[0.16em] text-saffron">
                  VERSE {verse.ref}
                </span>
                <VerseMeaningText verse={verse} className="mt-1 line-clamp-2 block text-sm leading-6 text-text" />
                <span lang="sa" className="mt-1 line-clamp-1 block truncate font-deva text-sm text-faint">
                  {verse.sanskrit.replace(/\n/g, " ")}
                </span>
              </span>
              <span aria-hidden="true" className="text-2xl text-faint transition-transform group-hover:translate-x-0.5">
                ›
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <nav aria-label="Chapter navigation" className="mt-10 flex flex-wrap items-center justify-between gap-3">
        {prevChapter ? (
          <Link href={`/chapters/${prevChapter}`} className="inline-flex min-h-11 items-center rounded-full border border-border-soft px-5 text-[11px] font-semibold tracking-[0.12em] text-gold transition-colors hover:border-gold-dim">
            ← CHAPTER {prevChapter}
          </Link>
        ) : (
          <span />
        )}
        {nextChapter && (
          <Link href={`/chapters/${nextChapter}`} className="inline-flex min-h-11 items-center rounded-full bg-saffron px-5 text-[11px] font-bold tracking-[0.12em] text-bg transition-opacity hover:opacity-90">
            CHAPTER {nextChapter} →
          </Link>
        )}
      </nav>
    </main>
  );
}
