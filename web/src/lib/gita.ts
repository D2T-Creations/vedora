import bundledCorpus from "@/data/gita/corpus.json";
import type {
  GitaChapter,
  GitaCorpus,
  GitaTerm,
  Verse,
} from "@/lib/verse-types";

const corpus = bundledCorpus as GitaCorpus;

/** Return canonical verses in chapter/verse order. */
export function getAllVerses(): Verse[] {
  return corpus.verses;
}

/** Return all verses for a chapter, or an empty array for an invalid chapter. */
export function getChapterVerses(chapterNumber: number): Verse[] {
  return corpus.verses.filter((verse) => verse.chapter === chapterNumber);
}

/** Find a verse by its canonical chapter.verse reference (for example `2.47`). */
export function getVerseByReference(reference: string): Verse | undefined {
  return corpus.verses.find((verse) => verse.ref === reference);
}

export function getGitaChapters(): GitaChapter[] {
  return corpus.chapters;
}

export function getChapterByNumber(chapterNumber: number): GitaChapter | undefined {
  return corpus.chapters.find((chapter) => chapter.n === chapterNumber);
}

/** Next verse in canonical order, or undefined at the end of the corpus. */
export function getNextVerse(reference: string): Verse | undefined {
  const index = corpus.verses.findIndex((verse) => verse.ref === reference);
  if (index < 0) return undefined;
  return corpus.verses[index + 1];
}

/** Previous verse in canonical order, or undefined at the start of the corpus. */
export function getPreviousVerse(reference: string): Verse | undefined {
  const index = corpus.verses.findIndex((verse) => verse.ref === reference);
  if (index <= 0) return undefined;
  return corpus.verses[index - 1];
}

/** Index of a verse ref in canonical order, or -1. */
export function getVerseIndex(reference: string): number {
  return corpus.verses.findIndex((verse) => verse.ref === reference);
}

export interface FeedWindowItem {
  verse: Verse;
  index: number;
  chapterEnglish: string;
}

/**
 * Bounded window around an index for the reels feed.
 * Default: 2 before + active + 3 after (6 cards max in DOM).
 */
export function getFeedWindow(
  centerIndex: number,
  before = 2,
  after = 3,
): FeedWindowItem[] {
  const start = Math.max(0, centerIndex - before);
  const end = Math.min(corpus.verses.length - 1, centerIndex + after);
  const items: FeedWindowItem[] = [];
  for (let i = start; i <= end; i += 1) {
    const verse = corpus.verses[i];
    items.push({
      verse,
      index: i,
      chapterEnglish:
        corpus.chapters.find((c) => c.n === verse.chapter)?.english ?? "The Gita",
    });
  }
  return items;
}

export function getFeedTotal(): number {
  return corpus.verses.length;
}

export function getAllTerms(): GitaTerm[] {
  return corpus.terms;
}

export function getTermBySlug(slug: string): GitaTerm | undefined {
  return corpus.terms.find((term) => term.slug === slug);
}

/** Verses tagged with a glossary term slug, in canonical order. */
export function getVersesByTermSlug(slug: string): Verse[] {
  return corpus.verses.filter((verse) => verse.terms.includes(slug));
}

/** Resolve a verse's term slugs to full glossary entries, preserving order. */
export function getVerseTerms(verse: Verse): GitaTerm[] {
  const bySlug = new Map(corpus.terms.map((term) => [term.slug, term]));
  return verse.terms
    .map((slug) => bySlug.get(slug))
    .filter((term): term is GitaTerm => Boolean(term));
}

function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}.]+/gu, " ")
    .trim();
}

/** Search the bundled corpus offline across references, scripture and translations. */
export function searchVerses(query: string, limit = 700): Verse[] {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [];

  const termsBySlug = new Map(corpus.terms.map((term) => [term.slug, term]));
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const matches = corpus.verses.filter((verse) => {
    const chapter = corpus.chapters[verse.chapter - 1];
    const relatedTerms = verse.terms
      .map((slug) => termsBySlug.get(slug))
      .filter((term): term is GitaTerm => Boolean(term))
      .flatMap((term) => [
        term.slug,
        term.sanskrit,
        term.iast,
        term.english,
        term.hindi,
        term.gloss,
      ]);
    const searchableText = normalizeSearchText(
      [
        verse.ref,
        verse.sanskrit,
        verse.iast,
        verse.english,
        verse.hindi,
        verse.speaker,
        chapter?.english ?? "",
        chapter?.sanskrit ?? "",
        ...verse.terms,
        ...relatedTerms,
      ].join(" "),
    );

    return tokens.every((token) => searchableText.includes(token));
  });

  return matches.slice(0, Math.max(0, limit));
}

export function getGitaCorpusMetadata() {
  return {
    name: corpus.name,
    publisher: corpus.publisher,
    sourceUrl: corpus.url,
    generated: corpus.generated,
    counts: corpus.counts,
    notes: corpus.notes,
  };
}

/** Human-friendly speaker label, e.g. `krishna` -> `Krishna`. */
export function speakerLabel(speaker: Verse["speaker"]): string {
  return speaker.charAt(0).toUpperCase() + speaker.slice(1);
}
