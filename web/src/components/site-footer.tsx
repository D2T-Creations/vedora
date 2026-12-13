import Link from "next/link";

import { getGitaCorpusMetadata } from "@/lib/gita";

export default function SiteFooter() {
  const source = getGitaCorpusMetadata();

  return (
    <footer className="mt-auto border-t border-border bg-sunken/60 pb-24 md:pb-0">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-xl font-semibold tracking-tight">
              vedora<span className="text-saffron">.</span>
            </p>
            <p className="mt-1 text-[10px] font-medium tracking-[0.2em] text-faint">
              ANCIENT WISDOM. EVERYDAY CLARITY.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              The Bhagavad Gita — 700 verses in Sanskrit with English and Hindi
              translation, one shloka at a time.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <Link href="/chapters" className="text-muted transition-colors hover:text-cream">
              Chapters
            </Link>
            <Link href="/daily" className="text-muted transition-colors hover:text-cream">
              Daily verse
            </Link>
            <Link href="/search" className="text-muted transition-colors hover:text-cream">
              Search
            </Link>
            <Link href="/settings" className="text-muted transition-colors hover:text-cream">
              Settings
            </Link>
            <Link href="/about" className="text-muted transition-colors hover:text-cream">
              About &amp; sources
            </Link>
          </nav>
        </div>

        <div className="border-t border-border pt-5 text-xs leading-5 text-faint">
          <p>
            Text &amp; translation:{" "}
            <a
              href={source.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="text-gold underline-offset-4 hover:underline"
            >
              {source.publisher}
            </a>{" "}
            — {source.name}. Sanskrit text is public domain; translations © the
            Trust, shared under the terms on its research page.
          </p>
          <p className="mt-2">
            Vedora web · The same corpus as the Vedora mobile app. Reading works
            without an account; saved verses stay on this device.
          </p>
        </div>
      </div>
    </footer>
  );
}
