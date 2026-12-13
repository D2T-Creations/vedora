"use client";

import Link from "next/link";

import SaveButton from "@/components/save-button";
import ShareButton from "@/components/share-button";
import type { Verse } from "@/lib/verse-types";

interface VerseActionsProps {
  verse: Verse;
  publisher: string;
  sourceUrl: string;
  showCardLink?: boolean;
}

export default function VerseActions({
  verse,
  publisher,
  sourceUrl,
  showCardLink = true,
}: VerseActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <SaveButton refValue={verse.ref} variant="pill" />
      <ShareButton verse={verse} publisher={publisher} sourceUrl={sourceUrl} variant="pill" />
      {showCardLink && (
        <Link
          href={`/verse/${verse.ref}/card`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-dim px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
        >
          <span aria-hidden="true">▧</span>
          <span>CARD</span>
        </Link>
      )}
    </div>
  );
}
