"use client";

import { usePreferences } from "@/components/preferences";
import { verseMeaning } from "@/lib/reading";
import type { Verse } from "@/lib/verse-types";

/** Selected-language meaning line for a feed card. */
export default function ClientVerseCard({ verse }: { verse: Verse }) {
  const { language } = usePreferences();

  return (
    <p
      lang={language === "hindi" ? "hi" : "en"}
      className="verse-meaning text-[#e1e6ef]"
    >
      {verseMeaning(verse, language)}
    </p>
  );
}
