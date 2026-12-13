export type VerseSpeaker = "krishna" | "arjuna" | "sanjaya" | "dhritarashtra";

export type ReadingLanguage = "english" | "hindi";

/** Canonical verse shape in the bundled Bhagavad Gita corpus. */
export interface Verse {
  /** Stable canonical reference, for example `2.47`. */
  ref: string;
  chapter: number;
  verse: number;
  speaker: VerseSpeaker;
  sanskrit: string;
  /** IAST transliteration. */
  iast: string;
  english: string;
  hindi: string;
  terms: string[];
  /** Original source page for this verse. */
  url: string;
}

export interface GitaChapter {
  n: number;
  sanskrit: string;
  iast: string;
  english: string;
  hindi: string;
  verses: number;
  url: string;
}

export interface GitaTerm {
  slug: string;
  sanskrit: string;
  iast: string;
  english: string;
  hindi: string;
  gloss: string;
  verses: number;
}

export interface GitaCorpus {
  name: string;
  publisher: string;
  url: string;
  generated: string;
  counts: {
    verses: number;
    chapters: number;
    bySpeaker: Record<VerseSpeaker, number>;
  };
  terms: GitaTerm[];
  notes: Record<string, string>;
  chapters: GitaChapter[];
  verses: Verse[];
}
