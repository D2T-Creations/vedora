import type { Metadata } from "next";

import SearchExperience from "@/components/search-experience";

export const metadata: Metadata = {
  title: "Search the Gita",
  description:
    "Search all 700 Bhagavad Gita verses by word, meaning, Sanskrit, speaker or reference — instantly, offline in your browser.",
};

export default function SearchPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <SearchExperience />
    </main>
  );
}
