import bundledCorpus from '@/src/data/gita/corpus.json';
import type { GitaCorpus, Verse } from '@/src/types/verse';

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

export function getGitaChapters() {
  return corpus.chapters;
}

function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}.]+/gu, ' ')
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
      .filter((term): term is (typeof corpus.terms)[number] => Boolean(term))
      .flatMap((term) => [term.slug, term.sanskrit, term.iast, term.english, term.hindi, term.gloss]);
    const searchableText = normalizeSearchText([
      verse.ref,
      verse.sanskrit,
      verse.iast,
      verse.english,
      verse.hindi,
      verse.speaker,
      chapter?.english ?? '',
      chapter?.sanskrit ?? '',
      ...verse.terms,
      ...relatedTerms,
    ].join(' '));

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
  };
}