"use client";

import { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";

import SaveButton from "@/components/save-button";
import { usePreferences } from "@/components/preferences";
import { getVerseByReference } from "@/lib/gita";
import { verseMeaning } from "@/lib/reading";
import { getSavedVerseRefs } from "@/lib/storage";
import type { Verse } from "@/lib/verse-types";

function readSavedVerses(): Verse[] {
  return getSavedVerseRefs()
    .map((ref) => getVerseByReference(ref))
    .filter((verse): verse is Verse => Boolean(verse));
}

let cachedSavedJson = "";
let cachedSavedVerses: Verse[] = [];

function getSavedSnapshot(): Verse[] {
  const json = getSavedVerseRefs().join(",");
  if (json !== cachedSavedJson) {
    cachedSavedJson = json;
    cachedSavedVerses = readSavedVerses();
  }
  return cachedSavedVerses;
}

export default function SavedList() {
  const verses = useSyncExternalStore(
    useCallback(
      (onStoreChange: () => void) => {
        window.addEventListener("vedora:saved-changed", onStoreChange);
        window.addEventListener("storage", onStoreChange);
        return () => {
          window.removeEventListener("vedora:saved-changed", onStoreChange);
          window.removeEventListener("storage", onStoreChange);
        };
      },
      [],
    ),
    getSavedSnapshot,
    () => [] as Verse[],
  );
  const { language } = usePreferences();

  if (verses.length === 0) {
    return (
      <div className="flex flex-col items-center px-6 py-20 text-center">
        <p aria-hidden="true" className="text-5xl text-gold">
          ◇
        </p>
        <h2 className="mt-4 text-xl font-semibold text-text">No saved verses yet</h2>
        <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
          Save a verse while reading. It will be waiting here whenever you return.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-saffron px-6 text-[11px] font-bold tracking-[0.14em] text-bg transition-opacity hover:opacity-90"
        >
          START READING →
        </Link>
      </div>
    );
  }

  return (
    <div>
      <ul className="space-y-3">
        {verses.map((verse) => (
          <li
            key={verse.ref}
            className="rounded-2xl border border-border bg-surface p-5"
          >
            <Link href={`/verse/${verse.ref}`} className="block">
              <span className="text-[10px] font-semibold tracking-[0.16em] text-saffron">
                BHAGAVAD GITA · {verse.ref}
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
            <div className="mt-3 text-right">
              <SaveButton refValue={verse.ref} variant="text" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
