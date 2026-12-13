"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { usePreferences } from "@/components/preferences";
import { buildVerseShareText, shareVerseText } from "@/lib/share";
import type { Verse } from "@/lib/verse-types";

type ShareButtonVariant = "pill" | "icon";

const variantClasses: Record<ShareButtonVariant, string> = {
  pill: "min-h-11 border-gold-dim px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-gold hover:border-gold hover:bg-gold/10",
  icon: "size-11 border-border-soft bg-elevated text-base text-gold hover:border-gold-dim",
};

interface ShareButtonProps {
  verse: Verse;
  publisher: string;
  sourceUrl: string;
  variant?: ShareButtonVariant;
  className?: string;
}

export default function ShareButton({
  verse,
  publisher,
  sourceUrl,
  variant = "pill",
  className = "",
}: ShareButtonProps) {
  const { language } = usePreferences();
  const [status, setStatus] = useState<"" | "copied" | "failed">("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleShare = useCallback(async () => {
    const text = buildVerseShareText(verse, language, publisher, sourceUrl);
    const result = await shareVerseText(`Bhagavad Gita ${verse.ref}`, text);
    if (result === "copied" || result === "failed") {
      setStatus(result);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setStatus(""), 2600);
    }
  }, [verse, language, publisher, sourceUrl]);

  const feedback =
    status === "copied" ? "Copied" : status === "failed" ? "Share failed" : "";

  if (variant === "icon") {
    return (
      <span className={`relative inline-flex ${className}`}>
        <button
          type="button"
          onClick={() => void handleShare()}
          aria-label={`Share verse ${verse.ref}`}
          className={`inline-flex cursor-pointer items-center justify-center rounded-full border transition-colors ${variantClasses.icon}`}
        >
          <span aria-hidden="true">↗</span>
        </button>
        {feedback && (
          <span
            role="status"
            className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-elevated px-2.5 py-1 text-[10px] font-semibold tracking-wide whitespace-nowrap text-cream"
          >
            {feedback}
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={`relative inline-flex ${className}`}>
      <button
        type="button"
        onClick={() => void handleShare()}
        aria-label={`Share verse ${verse.ref}`}
        className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border transition-colors ${variantClasses.pill}`}
      >
        <span aria-hidden="true">↗</span>
        <span>{feedback || "SHARE"}</span>
      </button>
    </span>
  );
}
