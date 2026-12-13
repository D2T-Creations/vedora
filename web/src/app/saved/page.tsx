import type { Metadata } from "next";

import SavedList from "@/components/saved-list";

export const metadata: Metadata = {
  title: "Saved verses",
  description:
    "Verses you saved while reading the Bhagavad Gita. Stored only on this device — no account needed.",
};

export default function SavedPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <p className="text-[10px] font-semibold tracking-[0.2em] text-saffron">
        YOUR PERSONAL COLLECTION
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Saved verses.</h1>
      <p className="mt-2 text-sm text-muted">
        Kept on this device. Remove a verse any time — reading never requires an
        account.
      </p>
      <div className="mt-8">
        <SavedList />
      </div>
    </main>
  );
}
