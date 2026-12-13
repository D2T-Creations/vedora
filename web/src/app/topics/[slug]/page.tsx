import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { VerseMeaningText } from "@/components/verse-meaning-text";
import {
  getAllTerms,
  getTermBySlug,
  getVersesByTermSlug,
} from "@/lib/gita";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllTerms().map((term) => ({ slug: term.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const term = getTermBySlug(slug);
  if (!term) return { title: "Topic not found" };
  return {
    title: `${term.english} — Gita verses`,
    description: `${term.english}: ${term.gloss} Read all ${term.verses} verses tagged with this theme.`,
  };
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params;
  const term = getTermBySlug(slug);
  if (!term) notFound();

  const verses = getVersesByTermSlug(slug);

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/chapters"
        className="inline-block text-[11px] font-semibold tracking-[0.16em] text-gold underline-offset-4 hover:underline"
      >
        ‹ ALL TOPICS
      </Link>

      <p className="mt-8 text-[10px] font-semibold tracking-[0.2em] text-saffron">
        KEY TERM · {term.verses} VERSES
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">{term.english}</h1>
      <p lang="sa" className="mt-2 font-deva text-2xl text-gold">
        {term.sanskrit}
      </p>
      <p className="mt-1 text-sm text-muted italic">{term.iast}</p>
      <p lang="hi" className="mt-1 font-hindi text-sm text-muted">
        {term.hindi}
      </p>
      <p className="mt-4 max-w-2xl text-base leading-7 text-cream">{term.gloss}</p>
      <p className="mt-2 text-xs leading-5 text-faint">
        Editorial topic tag from the corpus glossary — tags help discovery and
        are not an official theological classification.
      </p>

      <ol className="mt-8 space-y-2.5">
        {verses.map((verse) => (
          <li key={verse.ref}>
            <Link
              href={`/verse/${verse.ref}`}
              className="group flex min-h-20 items-center gap-4 rounded-2xl border border-border bg-surface px-4 py-3.5 transition-colors hover:border-gold-dim"
            >
              <span className="flex shrink-0 items-center justify-center rounded-xl bg-elevated px-3 py-2 text-[11px] font-bold text-gold">
                {verse.ref}
              </span>
              <span className="min-w-0 flex-1">
                <VerseMeaningText verse={verse} className="line-clamp-2 block text-sm leading-6 text-text" />
                <span lang="sa" className="mt-1 line-clamp-1 block truncate font-deva text-sm text-faint">
                  {verse.sanskrit.replace(/\n/g, " ")}
                </span>
              </span>
              <span aria-hidden="true" className="text-2xl text-faint transition-transform group-hover:translate-x-0.5">
                ›
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <nav aria-label="More topics" className="mt-10">
        <p className="text-[10px] font-semibold tracking-[0.18em] text-faint">
          MORE THEMES
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {getAllTerms()
            .filter((other) => other.slug !== term.slug)
            .slice(0, 12)
            .map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/topics/${other.slug}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border-soft bg-surface px-3.5 text-xs text-cream transition-colors hover:border-gold-dim"
                >
                  <span lang="sa" className="font-deva text-gold">
                    {other.sanskrit}
                  </span>
                  {other.english}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </main>
  );
}
