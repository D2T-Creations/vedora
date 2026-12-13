"use client";

import { usePreferences } from "@/components/preferences";
import type { ReadingLanguage } from "@/lib/verse-types";

const OPTIONS: Array<{ value: ReadingLanguage; short: string; long: string }> = [
  { value: "english", short: "EN", long: "ENGLISH" },
  { value: "hindi", short: "हि", long: "हिन्दी" },
];

interface LanguageSwitchProps {
  variant?: "compact" | "full";
  className?: string;
}

export default function LanguageSwitch({
  variant = "compact",
  className = "",
}: LanguageSwitchProps) {
  const { language, setLanguage } = usePreferences();
  const full = variant === "full";

  return (
    <div
      role="group"
      aria-label="Meaning language"
      className={`inline-flex rounded-full border border-border-soft bg-sunken p-1 ${
        full ? "bg-surface" : ""
      } ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = language === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLanguage(option.value)}
            aria-pressed={active}
            className={`inline-flex min-h-9 cursor-pointer items-center justify-center rounded-full font-semibold transition-colors ${
              full ? "px-5 text-[10px] tracking-[0.12em]" : "min-w-11 px-3 text-[11px]"
            } ${active ? "bg-border-soft text-text" : "text-faint hover:text-cream"}`}
          >
            {full ? option.long : option.short}
          </button>
        );
      })}
    </div>
  );
}
