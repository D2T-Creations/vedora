"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import LanguageSwitch from "@/components/language-switch";
import { usePreferences } from "@/components/preferences";
import { searchVerses, speakerLabel } from "@/lib/gita";
import { verseMeaning } from "@/lib/reading";
import type { Verse } from "@/lib/verse-types";

const RESULT_LIMIT = 80;
const SUGGESTIONS = ["dharma", "karma", "yoga", "peace", "2.47"];

export default function SearchExperience() {
  const [query, setQuery] = useState("");
  const { language } = usePreferences();

  const results = useMemo(() => searchVerses(query, RESULT_LIMIT + 1), [query]);
  const hasMore = results.length > RESULT_LIMIT;
  const visibleResults: Verse[] = hasMore ? results.slice(0, RESULT_LIMIT) : results;
  const trimmedQuery = query.trim();

  return (
    <div className="mx-auto w-full max-w-3xl">
      <p className="text-[10px] font-semibold tracking-[0.2em] text-saffron">
        FIND A MOMENT OF WISDOM
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Search the Gita.</h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted">
        Search all 700 verses by word, meaning, Sanskrit or reference.
      </p>

      <div className="mt-6 flex min-h-14 items-center gap-3 rounded-2xl border border-[#354158] bg-[#151f30] px-4">
        <span aria-hidden="true" className="text-2xl text-gold">
          ⌕
        </span>
        <label className="sr-only" htmlFor="gita-search">
          Search Bhagavad Gita verses
        </label>
        <input
          id="gita-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try karma, dharma, 2.47..."
          autoCapitalize="none"
          autoCorrect="off"
          className="min-w-0 flex-1 bg-transparent text-sm text-text outline-none placeholder:text-faint"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="cursor-pointer px-1 text-2xl leading-none text-muted hover:text-cream"
          >
            ×
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-[10px] font-bold tracking-[0.16em] text-[#8c9ab0]">
          {trimmedQuery
            ? `${results.length}${hasMore ? "+" : ""} MATCHES`
            : "START WITH A WORD"}
        </p>
        <LanguageSwitch />
      </div>

      {!trimmedQuery && (
        <div className="mt-4 flex flex-wrap gap-2">
          {SUGGESTIONS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="min-h-10 cursor-pointer rounded-full border border-[#344056] bg-[#151f30] px-4 text-xs text-[#d4dce8] transition-colors hover:border-gold-dim hover:text-cream"
            >
              {term}
            </button>
          ))}
        </div>
      )}

      {trimmedQuery && results.length === 0 && (
        <div className="px-5 py-12 text-center">
          <p aria-hidden="true" className="text-4xl text-gold">
            ⌕
          </p>
          <p className="mt-3 text-lg font-semibold text-text">No verses found</p>
          <p className="mx-auto mt-1.5 max-w-sm text-sm leading-6 text-muted">
            Try another word, a Sanskrit term, or a reference like 2.47.
          </p>
        </div>
      )}

      {visibleResults.length > 0 && (
        <ul className="mt-6 space-y-3">
          {visibleResults.map((verse) => (
            <li key={verse.ref}>
              <Link
                href={`/verse/${verse.ref}`}
                className="content-auto block rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-gold-dim"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-saffron">
                    BHAGAVAD GITA · {verse.ref}
                  </span>
                  <span className="text-[9px] font-medium tracking-[0.14em] text-faint uppercase">
                    {speakerLabel(verse.speaker)}
                  </span>
                </span>
                <span
                  lang="sa"
                  className="verse-sanskrit-sm mt-3 line-clamp-2 block text-center font-deva text-cream"
                >
                  {verse.sanskrit}
                </span>
                <span
                  lang={language === "hindi" ? "hi" : "en"}
                  className="mt-3 line-clamp-3 block text-sm leading-6 text-[#d7dfea]"
                >
                  {verseMeaning(verse, language)}
                </span>
                <span className="mt-3 block text-[10px] font-semibold tracking-[0.16em] text-gold">
                  READ VERSE →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {hasMore && (
        <p className="px-3 py-6 text-center text-sm leading-6 text-muted">
          Showing first {RESULT_LIMIT} matches. Refine your search to see more
          specific results.
        </p>
      )}
    </div>
  );
}
