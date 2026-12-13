"use client";

import { usePreferences } from "@/components/preferences";
import { verseMeaning } from "@/lib/reading";
import type { Verse } from "@/lib/verse-types";

/** Selected-language meaning text (client island for server pages). */
export function VerseMeaningText({
  verse,
  className = "",
}: {
  verse: Verse;
  className?: string;
}) {
  const { language } = usePreferences();
  return (
    <span lang={language === "hindi" ? "hi" : "en"} className={className}>
      {verseMeaning(verse, language)}
    </span>
  );
}
