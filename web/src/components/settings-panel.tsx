"use client";

import { useState } from "react";

import LanguageSwitch from "@/components/language-switch";
import { usePreferences } from "@/components/preferences";
import { getSavedVerseRefs } from "@/lib/storage";
import type { TextScale } from "@/lib/storage";

const TEXT_SIZES: Array<{ value: TextScale; label: string }> = [
  { value: "sm", label: "Small" },
  { value: "md", label: "Medium" },
  { value: "lg", label: "Large" },
];

export default function SettingsPanel() {
  const { textScale, setTextScale } = usePreferences();
  const [message, setMessage] = useState("");

  const exportSaved = () => {
    const refs = getSavedVerseRefs();
    const lines = [
      "Vedora — saved verses",
      "",
      ...(refs.length > 0 ? refs.map((ref) => `https://vedora.example/verse/${ref}`) : ["(none saved yet)"]),
      "",
      "Saved on this device only. Reading never requires an account.",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "vedora-saved-verses.txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setMessage(
      refs.length > 0
        ? `Exported ${refs.length} saved verse link${refs.length === 1 ? "" : "s"}.`
        : "No saved verses to export yet.",
    );
  };

  return (
    <div className="space-y-4">
      <section
        aria-label="Reading language"
        className="rounded-2xl border border-border bg-surface p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-text">Meaning language</h2>
            <p className="mt-1 max-w-md text-sm leading-6 text-muted">
              Choose whether verse meanings and search results show in English or
              Hindi. Sanskrit and transliteration always stay visible.
            </p>
          </div>
          <LanguageSwitch variant="full" />
        </div>
      </section>

      <section
        aria-label="Verse text size"
        className="rounded-2xl border border-border bg-surface p-6"
      >
        <h2 className="text-base font-semibold text-text">Verse text size</h2>
        <p className="mt-1 max-w-md text-sm leading-6 text-muted">
          Make shlokas larger or smaller. Your choice applies everywhere and is
          kept on this device.
        </p>
        <div
          role="group"
          aria-label="Verse text size"
          className="mt-4 inline-flex rounded-full border border-border-soft bg-sunken p-1"
        >
          {TEXT_SIZES.map((option) => {
            const active = textScale === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setTextScale(option.value)}
                aria-pressed={active}
                className={`min-h-10 cursor-pointer rounded-full px-5 text-sm font-medium transition-colors ${
                  active ? "bg-border-soft text-text" : "text-muted hover:text-cream"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <p lang="sa" className="verse-sanskrit-sm mt-5 font-deva text-cream">
          कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।
        </p>
        <p className="mt-1 text-xs text-faint">kamaṇyevādhikāraste mā phaleṣu kadācana</p>
      </section>

      <section
        aria-label="Your data"
        className="rounded-2xl border border-border bg-surface p-6"
      >
        <h2 className="text-base font-semibold text-text">Your data on this device</h2>
        <p className="mt-1 max-w-md text-sm leading-6 text-muted">
          Saved verses, reading progress, streaks and preferences live only in
          this browser — no account, no tracking. Download your saved verse
          links any time.
        </p>
        <button
          type="button"
          onClick={exportSaved}
          className="mt-4 inline-flex min-h-11 cursor-pointer items-center rounded-full border border-gold-dim px-5 text-[11px] font-semibold tracking-[0.12em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
        >
          DOWNLOAD SAVED VERSES (.TXT)
        </button>
        {message && (
          <p role="status" className="mt-3 text-sm text-success">
            {message}
          </p>
        )}
      </section>

      <section
        aria-label="About your pace"
        className="rounded-2xl border border-border-soft bg-elevated/60 p-6"
      >
        <p className="text-[10px] font-semibold tracking-[0.18em] text-gold">
          YOUR SPACE, YOUR PACE
        </p>
        <p className="mt-2 text-sm leading-6 text-muted">
          No account and no promotional notifications on web. Streaks here are a
          gentle record, never pressure — read one verse, a chapter, or nothing
          at all today.
        </p>
      </section>
    </div>
  );
}
