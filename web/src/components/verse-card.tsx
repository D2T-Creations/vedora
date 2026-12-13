"use client";

import type { ReactNode, Ref } from "react";

import { verseMeaning } from "@/lib/reading";
import type { ReadingLanguage, Verse } from "@/lib/verse-types";

interface VerseCardProps {
  verse: Verse;
  language: ReadingLanguage;
  cardRef?: Ref<HTMLElement>;
  children?: ReactNode;
}

/** Branded shareable verse card, mirroring the mobile verse-card export. */
export default function VerseCard({
  verse,
  language,
  cardRef,
  children,
}: VerseCardProps) {
  return (
    <article
      ref={cardRef}
      aria-label={`Shareable verse card for Bhagavad Gita ${verse.ref}`}
      className="mx-auto flex min-h-[520px] w-full max-w-md flex-col justify-between overflow-hidden rounded-md border border-gold-dim bg-surface px-7 py-9 shadow-2xl shadow-black/50"
    >
      <div className="text-center">
        <p aria-hidden="true" className="text-4xl text-gold">
          ॐ
        </p>
        <p className="mt-2 text-[10px] font-semibold tracking-[0.3em] text-gold">
          THE BHAGAVAD GITA
        </p>
        <div aria-hidden="true" className="mx-auto mt-4 h-px w-14 bg-gold-dim" />
      </div>

      <div className="py-8 text-center">
        <p lang="sa" className="verse-sanskrit font-deva text-cream">
          {verse.sanskrit}
        </p>
        <p className="mt-4 text-sm leading-6 text-muted italic">{verse.iast}</p>

        <div aria-hidden="true" className="my-6 flex items-center justify-center gap-3">
          <span className="h-px w-9 bg-gold-dim" />
          <span className="text-xs text-gold">✦</span>
          <span className="h-px w-9 bg-gold-dim" />
        </div>

        <p
          lang={language === "hindi" ? "hi" : "en"}
          className="verse-meaning text-[#f0eee8]"
        >
          {verseMeaning(verse, language)}
        </p>
      </div>

      <div>
        {children}
        <div className="flex items-center justify-between border-t border-border-soft pt-5">
          <p className="text-[9px] font-semibold tracking-[0.14em] text-gold">
            BHAGAVAD GITA · {verse.ref}
          </p>
          <p className="text-[11px] font-bold tracking-[0.25em] text-cream">
            VEDORA
          </p>
        </div>
      </div>
    </article>
  );
}
