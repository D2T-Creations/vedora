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

export function getGitaCorpusMetadata() {
  return {
    name: corpus.name,
    publisher: corpus.publisher,
    sourceUrl: corpus.url,
    generated: corpus.generated,
    counts: corpus.counts,
  };
}