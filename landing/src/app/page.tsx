"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, Bookmark, Check, Heart, Share2 } from "lucide-react";

interface SampleVerse {
  id: string;
  ref: string;
  chapter: string;
  sanskrit: string;
  meaning: string;
  hindi: string;
  keyTerm: string;
  note: string;
  reflection: string;
}

const VERSES: SampleVerse[] = [
  {
    id: "2.47",
    ref: "2.47",
    chapter: "Sankhya Yoga",
    sanskrit:
      "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
    meaning:
      "Your right is to the work itself, never to its fruits. Do not act for rewards alone, and do not cling to inaction.",
    hindi: "तेरा कर्म करने में ही अधिकार है, उसके फलों में कभी नहीं।",
    keyTerm: "कर्मणि (Karmani) — focused action without outcome obsession",
    note: "Spoken when overwhelm or outcome anxiety stalls steady work.",
    reflection: "Give one task twenty minutes of undivided attention today.",
  },
  {
    id: "6.5",
    ref: "6.5",
    chapter: "Dhyana Yoga",
    sanskrit:
      "उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥",
    meaning:
      "Lift yourself up through your own effort; do not weigh yourself down. The self is its own friend or adversary.",
    hindi: "अपने द्वारा अपना उद्धार करो, अपने आप को नीचे न गिराओ।",
    keyTerm: "बन्धुः (Bandhuh) — steady inner ally",
    note: "Discipline works best as steady care rather than harsh self-criticism.",
    reflection: "Replace self-judgment on a stalled task with one concrete step.",
  },
  {
    id: "2.14",
    ref: "2.14",
    chapter: "Sankhya Yoga",
    sanskrit:
      "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः ।\nआगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ॥",
    meaning:
      "Contacts with the senses bring heat and cold, pleasure and pain. They come and go and pass away; endure them steadily.",
    hindi: "सर्दी-गर्मी और सुख-दुख देने वाले विषय क्षणिक हैं; उन्हें सहन करो।",
    keyTerm: "तितिक्षस्व (Titikshasva) — steady endurance without reaction",
    note: "Passing moods and external pressures shift like seasons; they are states, not permanent identity.",
    reflection: "Pause for two breaths before reacting to a sudden mood today.",
  },
];

const FEATURES = [
  {
    title: "One verse per screen",
    body: "Step vertically through verses in a calm feed without dense commentary walls.",
  },
  {
    title: "Study on demand",
    body: "Open plain meaning, key Sanskrit terms, context, and reflection only when you tap.",
  },
  {
    title: "Short daily rhythm",
    body: "Spend two unhurried minutes reading a few verses and carry one idea forward.",
  },
];

const QUESTIONS = [
  {
    q: "How is Vedora different from a standard Gita reader?",
    a: "Standard readers open to long chapters or full commentaries. Vedora isolates one shloka at a time and keeps deeper study one tap away.",
  },
  {
    q: "What if I only have a couple of minutes?",
    a: "The feed is paced for brief, quiet visits—read a single verse, check its note, and move on.",
  },
  {
    q: "Do I have to read chapters straight through?",
    a: "No. You can step verse by verse through the feed or expand a verse's context whenever you want anchor points.",
  },
];

export default function LandingPage() {
  const [index, setIndex] = useState(0);
  const [studyOpen, setStudyOpen] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const verse = VERSES[index] ?? VERSES[0];

  const move = (delta: number) => {
    setIndex((prev) => (prev + delta + VERSES.length) % VERSES.length);
    setStudyOpen(false);
  };

  const copyVerse = async (item: SampleVerse) => {
    const text = `Vedora · Bhagavad Gita ${item.ref} — "${item.meaning}"`;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Ignore clipboard permission errors in restricted browsers
    }
    setCopiedId(item.id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === item.id ? null : curr));
    }, 1600);
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <a href="#" className="font-display text-lg font-medium tracking-tight text-cream">
            Vedora
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6 text-sm text-muted">
            <a href="#features" className="hover:text-text">
              Features
            </a>
            <a href="#questions" className="hover:text-text">
              Questions
            </a>
            <a
              href="#reader"
              className="rounded-md bg-saffron px-3.5 py-1.5 font-medium text-bg hover:bg-gold"
            >
              Read
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section
          id="reader"
          className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24"
        >
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-widest text-gold">
              Vedora · Bhagavad Gita Feed
            </p>

            <h1 className="mt-4 font-display text-4xl font-normal leading-[1.12] tracking-tight text-text sm:text-5xl">
              One verse at a time, in a quiet feed.
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Read shlokas vertically without noise. Tap any verse when you want
              plain meaning, key Sanskrit words, and a short reflection.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="#features"
                className="rounded-md bg-saffron px-5 py-2.5 text-sm font-medium text-bg hover:bg-gold"
              >
                How it works
              </a>
              <button
                type="button"
                onClick={() => move(1)}
                className="rounded-md border border-border bg-surface px-4 py-2.5 text-sm text-cream hover:border-gold-dim"
              >
                Next verse
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-border bg-surface p-6">
              <div className="flex items-center justify-between border-b border-border-soft pb-4">
                <div className="text-xs">
                  <span className="font-medium text-gold">Gita {verse.ref}</span>
                  <span className="mx-2 text-faint">·</span>
                  <span className="text-muted">{verse.chapter}</span>
                </div>

                <div className="flex items-center gap-1">
                  <span className="mr-2 text-xs tabular-nums text-faint">
                    {index + 1}/{VERSES.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    aria-label="Previous verse"
                    className="flex h-8 w-8 items-center justify-center border border-border bg-sunken text-cream hover:border-gold-dim"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    aria-label="Next verse"
                    className="flex h-8 w-8 items-center justify-center border border-border bg-sunken text-cream hover:border-gold-dim"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-5">
                <p
                  lang="sa"
                  className="whitespace-pre-line font-deva text-lg leading-loose text-cream"
                >
                  {verse.sanskrit}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-text">
                  {verse.meaning}
                </p>

                <p
                  lang="hi"
                  className="mt-3 border-t border-border-soft pt-3 font-hindi text-xs leading-relaxed text-muted"
                >
                  {verse.hindi}
                </p>
              </div>

              {studyOpen && (
                <div className="mt-5 space-y-2.5 border-t border-border pt-4 text-xs leading-relaxed">
                  <p className="font-medium text-gold">{verse.keyTerm}</p>
                  <p className="text-muted">{verse.note}</p>
                  <p className="text-cream">Reflection: {verse.reflection}</p>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-border-soft pt-4">
                <button
                  type="button"
                  onClick={() => setStudyOpen((prev) => !prev)}
                  className="text-xs font-medium text-saffron underline-offset-4 hover:underline"
                >
                  {studyOpen ? "Hide study note" : "Open study note"}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLiked((prev) => ({ ...prev, [verse.id]: !prev[verse.id] }))}
                    aria-label="Like verse"
                    aria-pressed={Boolean(liked[verse.id])}
                    className={`flex h-8 w-8 items-center justify-center border ${
                      liked[verse.id]
                        ? "border-saffron bg-saffron/15 text-saffron"
                        : "border-border bg-sunken text-muted hover:text-text"
                    }`}
                  >
                    <Heart
                      className="h-3.5 w-3.5"
                      fill={liked[verse.id] ? "currentColor" : "none"}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSaved((prev) => ({ ...prev, [verse.id]: !prev[verse.id] }))}
                    aria-label="Bookmark verse"
                    aria-pressed={Boolean(saved[verse.id])}
                    className={`flex h-8 w-8 items-center justify-center border ${
                      saved[verse.id]
                        ? "border-gold bg-gold/15 text-gold"
                        : "border-border bg-sunken text-muted hover:text-text"
                    }`}
                  >
                    <Bookmark
                      className="h-3.5 w-3.5"
                      fill={saved[verse.id] ? "currentColor" : "none"}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => copyVerse(verse)}
                    aria-label="Copy verse"
                    className="flex h-8 items-center gap-1.5 border border-border bg-sunken px-2.5 text-xs text-muted hover:text-text"
                  >
                    {copiedId === verse.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-success" />
                        <span className="text-success">Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="border-t border-border py-16">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="font-display text-2xl font-normal text-cream sm:text-3xl">
              Designed for calm reading
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border-soft pt-8 md:grid-cols-3">
              {FEATURES.map((item) => (
                <div key={item.title}>
                  <h3 className="text-sm font-semibold text-text">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="questions" className="border-t border-border py-16">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="font-display text-2xl font-normal text-cream sm:text-3xl">
              Questions
            </h2>

            <dl className="mt-8 divide-y divide-border-soft border-t border-b border-border-soft">
              {QUESTIONS.map((item) => (
                <div key={item.q} className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:gap-8">
                  <dt className="text-sm font-medium text-cream md:col-span-5">
                    {item.q}
                  </dt>
                  <dd className="text-sm leading-relaxed text-muted md:col-span-7">
                    {item.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 text-xs text-faint">
          <span className="font-display text-sm text-cream">Vedora</span>
          <span>Verse-by-verse Bhagavad Gita feed</span>
        </div>
      </footer>
    </div>
  );
}
