"use client";

import LanguageSwitch from "@/components/language-switch";
import { usePreferences } from "@/components/preferences";
import { verseMeaning } from "@/lib/reading";
import type { Verse } from "@/lib/verse-types";

export default function VerseMeaningBlock({ verse }: { verse: Verse }) {
  const { language } = usePreferences();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-saffron">
          MEANING
        </p>
        <LanguageSwitch variant="full" />
      </div>
      <p
        lang={language === "hindi" ? "hi" : "en"}
        className="verse-meaning mt-4 text-[#e1e6ef]"
      >
        {verseMeaning(verse, language)}
      </p>
    </div>
  );
}
