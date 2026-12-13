import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Ornament from "@/components/ornament";
import RecitationPlayer from "@/components/recitation-player";
import VerseActions from "@/components/verse-actions";
import VerseMeaningBlock from "@/components/verse-meaning-block";
import {
  getAllVerses,
  getChapterByNumber,
  getGitaCorpusMetadata,
  getNextVerse,
  getPreviousVerse,
  getVerseByReference,
  getVerseTerms,
  speakerLabel,
} from "@/lib/gita";

type Props = { params: Promise<{ ref: string }> };

export function generateStaticParams() {
  return getAllVerses().map((verse) => ({ ref: verse.ref }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ref } = await params;
  const verse = getVerseByReference(ref);
  if (!verse) return { title: "Verse not found" };
  return {
    title: `Bhagavad Gita ${verse.ref}`,
    description: `${verse.iast} — Verse ${verse.ref}, spoken by ${speakerLabel(verse.speaker)}. ${verse.english}`,
    openGraph: {
      title: `Bhagavad Gita ${verse.ref} · Vedora`,
      description: verse.english,
      type: "article",
    },
  };
}

export default async function VerseDetailPage({ params }: Props) {
  const { ref } = await params;
  const verse = getVerseByReference(ref);
  if (!verse) notFound();

  const chapter = getChapterByNumber(verse.chapter);
  const source = getGitaCorpusMetadata();
  const terms = getVerseTerms(verse);
  const prev = getPreviousVerse(verse.ref);
  const next = getNextVerse(verse.ref);
  const notes = source.notes;

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/chapters/${verse.chapter}`}
          className="inline-block text-[11px] font-semibold tracking-[0.16em] text-gold underline-offset-4 hover:underline"
        >
          ‹ CHAPTER {verse.chapter}
        </Link>
        <VerseActions verse={verse} publisher={source.publisher} sourceUrl={source.sourceUrl} />
      </div>

      <header className="animate-rise pt-10 text-center">
        <p className="text-[10px] font-semibold tracking-[0.22em] text-saffron">
          BHAGAVAD GITA · CHAPTER {verse.chapter}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Verse {verse.ref}</h1>
        {chapter && <p className="mt-1.5 text-sm text-muted">{chapter.english}</p>}
        <p className="mt-1 text-xs tracking-[0.16em] text-faint uppercase">
          {speakerLabel(verse.speaker)} speaks
        </p>

        <Ornament className="my-8" />

        <p lang="sa" className="verse-sanskrit font-deva text-cream">
          {verse.sanskrit}
        </p>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-[#8994a8] italic">
          {verse.iast}
        </p>
      </header>

      <section aria-label="Translation" className="mt-10">
        <VerseMeaningBlock verse={verse} />
      </section>

      <div className="mt-8">
        <RecitationPlayer chapter={verse.chapter} />
      </div>

      {terms.length > 0 && (
        <section aria-label="Related themes" className="mt-10">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-saffron">
            RELATED THEMES
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {terms.map((term) => (
              <li key={term.slug}>
                <Link
                  href={`/topics/${term.slug}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-elevated px-3.5 text-xs text-cream transition-colors hover:bg-border-soft"
                  title={term.gloss}
                >
                  <span lang="sa" className="font-deva text-gold">
                    {term.sanskrit}
                  </span>
                  <span className="text-gold">{term.english}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-2">
            {terms.map((term) => (
              <li key={`gloss-${term.slug}`} className="text-sm leading-6 text-muted">
                <span lang="sa" className="font-deva text-cream">
                  {term.sanskrit}
                </span>{" "}
                ({term.iast}) — {term.gloss}{" "}
                <Link href={`/topics/${term.slug}`} className="text-gold underline-offset-4 hover:underline">
                  {term.verses} verses →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        aria-label="Text and translation source"
        className="mt-10 rounded-2xl border border-border bg-surface p-5"
      >
        <p className="text-[10px] font-semibold tracking-[0.2em] text-saffron">
          TEXT &amp; TRANSLATION SOURCE
        </p>
        <p className="mt-2 text-sm font-semibold text-text">{source.publisher}</p>
        <p className="mt-1 text-sm leading-6 text-muted">{source.name}.</p>
        {notes.translations && (
          <p className="mt-2 text-xs leading-5 text-faint">{notes.translations}</p>
        )}
        <p className="mt-3 text-xs break-all">
          <a
            href={verse.url}
            target="_blank"
            rel="noreferrer"
            className="text-gold underline-offset-4 hover:underline"
          >
            {verse.url}
          </a>
        </p>
        <p className="mt-1 text-xs break-all">
          <a
            href={source.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="text-gold underline-offset-4 hover:underline"
          >
            {source.sourceUrl}
          </a>
        </p>
      </section>

      <nav aria-label="Adjacent verses" className="mt-10 flex flex-wrap items-center justify-between gap-3">
        {prev ? (
          <Link href={`/verse/${prev.ref}`} className="inline-flex min-h-11 items-center rounded-full border border-border-soft px-5 text-[11px] font-semibold tracking-[0.12em] text-gold transition-colors hover:border-gold-dim">
            ← {prev.ref}
          </Link>
        ) : (
          <span className="inline-flex min-h-11 items-center px-2 text-[11px] tracking-[0.12em] text-faint">
            FIRST VERSE
          </span>
        )}
        <Link href={`/chapters/${verse.chapter}`} className="text-[11px] font-semibold tracking-[0.14em] text-muted underline-offset-4 hover:text-cream hover:underline">
          CHAPTER {verse.chapter} INDEX
        </Link>
        {next ? (
          <Link href={`/verse/${next.ref}`} className="inline-flex min-h-11 items-center rounded-full bg-saffron px-5 text-[11px] font-bold tracking-[0.12em] text-bg transition-opacity hover:opacity-90">
            {next.ref} →
          </Link>
        ) : (
          <span className="inline-flex min-h-11 items-center px-2 text-[11px] tracking-[0.12em] text-faint">
            LAST VERSE
          </span>
        )}
      </nav>
    </main>
  );
}
