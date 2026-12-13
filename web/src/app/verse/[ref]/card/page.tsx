import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import VerseCardStudio from "@/components/verse-card-studio";
import { getAllVerses, getGitaCorpusMetadata, getVerseByReference } from "@/lib/gita";

type Props = { params: Promise<{ ref: string }> };

export function generateStaticParams() {
  return getAllVerses().map((verse) => ({ ref: verse.ref }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ref } = await params;
  const verse = getVerseByReference(ref);
  if (!verse) return { title: "Verse card not found" };
  return {
    title: `Verse card ${verse.ref}`,
    description: `Create and download a shareable PNG card for Bhagavad Gita ${verse.ref}.`,
  };
}

export default async function VerseCardPage({ params }: Props) {
  const { ref } = await params;
  const verse = getVerseByReference(ref);
  if (!verse) notFound();

  const source = getGitaCorpusMetadata();

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <p className="pb-8 text-center text-[10px] font-semibold tracking-[0.22em] text-muted">
        VERSE CARD
      </p>
      <VerseCardStudio verse={verse} publisher={source.publisher} />
      <p className="mt-8 text-center">
        <Link href={`/verse/${verse.ref}`} className="text-[11px] font-semibold tracking-[0.14em] text-gold underline-offset-4 hover:underline">
          READ VERSE {verse.ref} →
        </Link>
      </p>
    </main>
  );
}
