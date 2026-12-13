import type { Metadata } from "next";
import Link from "next/link";

import { getAllTerms, getGitaCorpusMetadata } from "@/lib/gita";

export const metadata: Metadata = {
  title: "About & sources",
  description:
    "How Vedora uses the Hansi Gita Bhawan Trust corpus, attribution and licensing notes, and how reading data stays on your device.",
};

export default function AboutPage() {
  const source = getGitaCorpusMetadata();
  const notes = source.notes;
  const terms = getAllTerms();

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <p className="text-[10px] font-semibold tracking-[0.2em] text-saffron">
        ABOUT VEDORA
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">
        Ancient wisdom. Everyday clarity.
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
        Vedora is a calm reading experience for the Bhagavad Gita — one shloka
        at a time, in Sanskrit with English and Hindi meanings. This web
        edition mirrors the Vedora mobile app: same corpus, same dark
        devotional design, and reading that never requires an account.
      </p>

      <section aria-label="Content source" className="mt-10 rounded-2xl border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold text-text">Text &amp; translation source</h2>
        <p className="mt-2 text-sm font-semibold text-cream">{source.publisher}</p>
        <p className="mt-1 text-sm leading-6 text-muted">{source.name}.</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          Snapshot generated {source.generated} · {source.counts.verses} verses ·{" "}
          {source.counts.chapters} chapters · Krishna {source.counts.bySpeaker.krishna} ·
          Arjuna {source.counts.bySpeaker.arjuna} · Sanjaya{" "}
          {source.counts.bySpeaker.sanjaya} · Dhritarashtra{" "}
          {source.counts.bySpeaker.dhritarashtra}
        </p>
        <p className="mt-3 text-sm break-all">
          <a
            href={source.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="text-gold underline-offset-4 hover:underline"
          >
            {source.sourceUrl}
          </a>
        </p>

        {notes.sanskrit && (
          <>
            <h3 className="mt-6 text-[11px] font-semibold tracking-[0.16em] text-saffron">
              SANSKRIT TEXT
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-muted">{notes.sanskrit}</p>
          </>
        )}
        {notes.translations && (
          <>
            <h3 className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-saffron">
              TRANSLATIONS &amp; TERMS OF USE
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-muted">{notes.translations}</p>
          </>
        )}
        {notes.iast && (
          <>
            <h3 className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-saffron">
              TRANSLITERATION (IAST)
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-muted">{notes.iast}</p>
          </>
        )}
        {notes.corrections && (
          <>
            <h3 className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-saffron">
              CORRECTIONS
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-muted">{notes.corrections}</p>
          </>
        )}
        <p className="mt-5 border-t border-border pt-4 text-xs leading-5 text-faint">
          Attribution: Hansi Gita Bhawan Trust, {source.name}. Sanskrit text is
          public domain; English and Hindi translations © the Trust, used with
          attribution under the terms on its research page. Audio requires
          separate licensed recordings and is not bundled yet — chapter audio
          controls stay disabled until verified files are configured.
        </p>
      </section>

      <section aria-label="How Vedora works" className="mt-8 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-surface p-5">
          <p className="text-xl text-saffron" aria-hidden="true">✦</p>
          <h2 className="mt-2 text-sm font-semibold text-text">No account</h2>
          <p className="mt-1 text-sm leading-6 text-muted">
            Read all 700 verses immediately. Saved verses, progress, streaks and
            preferences live only in this browser.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5">
          <p className="text-xl text-saffron" aria-hidden="true">☀</p>
          <h2 className="mt-2 text-sm font-semibold text-text">Daily verse</h2>
          <p className="mt-1 text-sm leading-6 text-muted">
            One deterministic verse per calendar day — the same everywhere, no
            feed-refresh roulette.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5">
          <p className="text-xl text-saffron" aria-hidden="true">⌕</p>
          <h2 className="mt-2 text-sm font-semibold text-text">Offline search</h2>
          <p className="mt-1 text-sm leading-6 text-muted">
            Search runs in your browser across Sanskrit, transliteration,
            English, Hindi, speakers, chapters and {terms.length} glossary
            terms.
          </p>
        </div>
      </section>

      <section aria-label="Explore" className="mt-8 rounded-2xl border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold text-text">Start reading</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-full bg-saffron px-5 text-[11px] font-bold tracking-[0.12em] text-bg hover:opacity-90">
            OPEN THE FEED →
          </Link>
          <Link href="/daily" className="inline-flex min-h-11 items-center rounded-full border border-border-soft px-5 text-[11px] font-semibold tracking-[0.12em] text-gold hover:border-gold-dim">
            TODAY&apos;S VERSE
          </Link>
          <Link href="/chapters" className="inline-flex min-h-11 items-center rounded-full border border-border-soft px-5 text-[11px] font-semibold tracking-[0.12em] text-gold hover:border-gold-dim">
            BROWSE CHAPTERS
          </Link>
          <Link href="/settings" className="inline-flex min-h-11 items-center rounded-full border border-border-soft px-5 text-[11px] font-semibold tracking-[0.12em] text-gold hover:border-gold-dim">
            SETTINGS
          </Link>
        </div>
        <p className="mt-4 text-xs leading-5 text-faint">
          Found an inaccuracy? Check the verse&apos;s source page linked on the
          verse detail, and report corrections through the publisher&apos;s
          research page above. Verse text is never altered to fit the design.
        </p>
      </section>
    </main>
  );
}
