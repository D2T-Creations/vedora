import Link from "next/link";

import Ornament from "@/components/ornament";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
      <p className="text-[10px] font-semibold tracking-[0.24em] text-saffron">
        404 · PAGE NOT FOUND
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-text">
        This verse is not here.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-muted">
        The page or verse reference you opened does not exist in the 700-verse
        corpus. Try the chapter index or search for a word, meaning or
        reference like 2.47.
      </p>
      <Ornament className="my-8" />
      <div className="flex flex-wrap justify-center gap-2.5">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full bg-saffron px-6 text-[11px] font-bold tracking-[0.12em] text-bg hover:opacity-90"
        >
          OPEN THE FEED →
        </Link>
        <Link
          href="/chapters"
          className="inline-flex min-h-11 items-center rounded-full border border-border-soft px-6 text-[11px] font-semibold tracking-[0.12em] text-gold hover:border-gold-dim"
        >
          BROWSE CHAPTERS
        </Link>
        <Link
          href="/search"
          className="inline-flex min-h-11 items-center rounded-full border border-border-soft px-6 text-[11px] font-semibold tracking-[0.12em] text-gold hover:border-gold-dim"
        >
          SEARCH ⌕
        </Link>
      </div>
    </main>
  );
}
