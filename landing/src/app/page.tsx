"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  Heart,
  Search,
  Share2,
  Sparkles,
} from "lucide-react";

const PLAY_STORE_URL = "https://play.google.com/store";
const LANDING_VIDEO_URL =
  "https://res.cloudinary.com/dvw8cgfo/video/upload/v1797272060/landing-video.mp4";

interface SampleVerse {
  id: string;
  ref: string;
  chapter: string;
  sanskrit: string;
  meaning: string;
  hindi: string;
  keyTerm: string;
  historicalContext: string;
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
    historicalContext:
      "Spoken on the Kurukshetra field as Arjuna hesitates before an uncertain outcome, reframing duty around steady execution rather than clinging to results.",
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
    historicalContext:
      "Appears in the chapter on meditation and inner steadiness, treating self-discipline as internal alignment rather than external force.",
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
    historicalContext:
      "Introduces titiksha—steadfast endurance—comparing fleeting sensory shifts to seasonal heat and cold.",
    note: "Passing moods and external pressures shift like seasons; they are states, not permanent identity.",
    reflection: "Pause for two breaths before reacting to a sudden mood today.",
  },
];

const CAPABILITIES = [
  {
    icon: BookOpen,
    title: "Scroll the feed",
    body: "Step vertically through verses one screen at a time instead of facing long chapter walls.",
  },
  {
    icon: Sparkles,
    title: "Tap any verse to study",
    body: "Open plain meaning, original terms, historical context, and reflection only when you want them.",
  },
  {
    icon: Search,
    title: "Search and follow a plan",
    body: "Look up a verse in seconds or move through a short daily reading rhythm without losing your place.",
  },
];

const ANSWERS = [
  {
    q: "Is it free to start?",
    a: "Yes. Scrolling verses, switching translations, and trying the study view are free to explore, with optional deeper study tools when you want them.",
  },
  {
    q: "How is it different from a standard reader?",
    a: "Most readers open to a full chapter or dense commentary. This feed isolates one verse at a time and keeps deeper study right underneath it.",
  },
  {
    q: "What if I only have two minutes?",
    a: "That is the intended pace. Read one verse, tap to see what it means in plain words, and carry one small reflection into your day.",
  },
  {
    q: "Does explanations replace the original text?",
    a: "No. Study notes sit below or behind a tap so the verse itself stays primary and readable.",
  },
];

function PlayStoreBadge({
  href = PLAY_STORE_URL,
  size = "md",
}: {
  href?: string;
  size?: "sm" | "md" | "lg";
}) {
  const paddingClass =
    size === "sm"
      ? "px-3.5 py-2 text-xs"
      : size === "lg"
        ? "px-5 py-3 text-sm sm:px-6 sm:py-3.5"
        : "px-5 py-2.5 text-sm";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get it on Google Play"
      className={`inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent font-medium text-bg transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover active:translate-y-0 sm:w-auto ${paddingClass}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-4 w-4 shrink-0 fill-current"
      >
        <path d="M3.61 1.814L13.793 12 3.61 22.186a1.96 1.96 0 0 1-.44-1.258V3.072c0-.484.175-.927.44-1.258zm10.89 10.893l2.688 2.688-11.61 6.625 8.922-9.313zm3.553-2.025l2.337 1.334c.743.424.743 1.544 0 1.968l-2.337 1.334-2.967-2.967 2.967-1.669zM5.578 1.977l11.61 6.625-2.688 2.688-8.922-9.313z" />
      </svg>
      <span>Get on Google Play</span>
    </a>
  );
}

function HeroVideoShowcase() {
  return (
    <div className="flex w-full items-center justify-center">
      <video
        src={LANDING_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label="Vedora verse feed preview video"
        className="max-h-[420px] w-auto max-w-full rounded-[1.75rem] border border-border object-contain shadow-xs sm:max-h-[500px] sm:rounded-[2rem] lg:max-h-[560px] lg:rounded-[2.25rem]"
      />
    </div>
  );
}

export default function LandingPage() {
  const [index, setIndex] = useState(0);
  const [transitionKey, setTransitionKey] = useState(0);
  const [studyOpen, setStudyOpen] = useState(true);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [pulseAction, setPulseAction] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const verse = VERSES[index] ?? VERSES[0];

  const move = (delta: number) => {
    setIndex((prev) => (prev + delta + VERSES.length) % VERSES.length);
    setTransitionKey((k) => k + 1);
  };

  const triggerPulse = (key: string) => {
    setPulseAction(null);
    window.requestAnimationFrame(() => {
      setPulseAction(key);
      window.setTimeout(() => {
        setPulseAction((curr) => (curr === key ? null : curr));
      }, 300);
    });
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
    triggerPulse(`copy-${item.id}`);
    setCopiedId(item.id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === item.id ? null : curr));
    }, 1600);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-bg text-ink">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-20 border-b border-border bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
          <a href="#" className="shrink-0 font-display text-lg font-medium tracking-tight text-ink sm:text-xl">
            Vedora
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-muted md:flex lg:gap-7">
            <a href="#what-you-get" className="whitespace-nowrap transition-colors hover:text-ink">
              What you get
            </a>
            <a href="#same-scroll" className="whitespace-nowrap transition-colors hover:text-ink">
              Why a feed
            </a>
            <a href="#questions" className="whitespace-nowrap transition-colors hover:text-ink">
              Questions
            </a>
          </nav>

          <div className="shrink-0">
            <PlayStoreBadge size="sm" />
          </div>
        </div>
      </header>

      <main>
        {/* Hero Band: Left Editorial Intro + Right Video Showcase */}
        <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pt-10 pb-14 sm:gap-12 sm:px-6 sm:pt-14 sm:pb-20 lg:grid-cols-12 lg:pt-24 lg:pb-28">
          <div className="min-w-0 text-center lg:col-span-7 lg:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-warm sm:text-xs">
              Calm Verse Feed
            </p>

            <h1 className="mt-3 font-display text-3xl font-normal leading-[1.12] tracking-tight text-ink sm:mt-4 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Turn your restless scroll into two quiet minutes.
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-lg lg:mx-0">
              Read one verse at a time in a vertical feed. Tap any verse to see
              plain meaning, original terms, historical context, and a daily reflection.
            </p>

            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
              <PlayStoreBadge size="lg" />
              <a
                href="#feed-preview"
                className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-5 py-3.5 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-elevated active:translate-y-0"
              >
                Preview a verse
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <HeroVideoShowcase />
          </div>
        </section>

        {/* Interactive Feed Preview Stage */}
        <section id="feed-preview" className="border-t border-border py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-xs transition-shadow duration-300 hover:shadow-md sm:rounded-3xl sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-soft pb-3.5 sm:pb-4">
                <div
                  key={`meta-${verse.id}-${transitionKey}`}
                  className="animate-verse-enter flex min-w-0 items-center gap-2 text-xs"
                >
                  <span className="shrink-0 rounded-full bg-warm-soft px-2.5 py-1 font-medium text-warm">
                    Gita {verse.ref}
                  </span>
                  <span className="truncate text-muted">{verse.chapter}</span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="mr-1 text-xs tabular-nums text-faint sm:mr-1.5">
                    {index + 1} / {VERSES.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    aria-label="Previous verse"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg text-ink transition-all duration-150 hover:-translate-y-0.5 hover:border-ink/30 hover:bg-elevated active:translate-y-0 sm:h-8 sm:w-8"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    aria-label="Next verse"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg text-ink transition-all duration-150 hover:-translate-y-0.5 hover:border-ink/30 hover:bg-elevated active:translate-y-0 sm:h-8 sm:w-8"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div key={`body-${verse.id}-${transitionKey}`} className="animate-verse-enter pt-5 sm:pt-6">
                <p
                  lang="sa"
                  className="whitespace-pre-line font-deva text-base leading-loose text-ink sm:text-xl"
                >
                  {verse.sanskrit}
                </p>

                <p className="mt-3.5 font-display text-base leading-snug text-ink sm:mt-4 sm:text-xl">
                  {verse.meaning}
                </p>

                <p
                  lang="hi"
                  className="mt-3 font-hindi text-xs leading-relaxed text-muted"
                >
                  {verse.hindi}
                </p>
              </div>

              {studyOpen && (
                <div
                  key={`study-${verse.id}-${studyOpen ? "open" : "closed"}`}
                  className="animate-study-unfold mt-5 space-y-2.5 rounded-2xl border border-warm/20 bg-bg p-3.5 text-xs leading-relaxed transition-colors sm:mt-6 sm:space-y-3 sm:p-4 sm:text-sm"
                >
                  <p className="font-medium text-warm">{verse.keyTerm}</p>
                  <p className="text-muted">{verse.historicalContext}</p>
                  <p className="border-t border-border-soft pt-2.5 font-medium text-ink sm:pt-3">
                    Today: {verse.reflection}
                  </p>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-soft pt-4 sm:mt-6">
                <button
                  type="button"
                  onClick={() => setStudyOpen((prev) => !prev)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-sunken px-3.5 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:bg-elevated sm:py-1.5"
                >
                  <span>{studyOpen ? "Hide verse study" : "Tap verse to study"}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-muted transition-transform duration-200 ${
                      studyOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setLiked((prev) => ({ ...prev, [verse.id]: !prev[verse.id] }));
                      triggerPulse(`like-${verse.id}`);
                    }}
                    aria-label="Like verse"
                    aria-pressed={Boolean(liked[verse.id])}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-150 active:scale-95 sm:h-8 sm:w-8 ${
                      pulseAction === `like-${verse.id}` ? "animate-badge-pulse" : ""
                    } ${
                      liked[verse.id]
                        ? "border-warm bg-warm-soft text-warm"
                        : "border-border bg-bg text-muted hover:text-ink"
                    }`}
                  >
                    <Heart
                      className="h-3.5 w-3.5 transition-transform duration-150"
                      fill={liked[verse.id] ? "currentColor" : "none"}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSaved((prev) => ({ ...prev, [verse.id]: !prev[verse.id] }));
                      triggerPulse(`save-${verse.id}`);
                    }}
                    aria-label="Save verse"
                    aria-pressed={Boolean(saved[verse.id])}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-150 active:scale-95 sm:h-8 sm:w-8 ${
                      pulseAction === `save-${verse.id}` ? "animate-badge-pulse" : ""
                    } ${
                      saved[verse.id]
                        ? "border-ink bg-ink text-bg"
                        : "border-border bg-bg text-muted hover:text-ink"
                    }`}
                  >
                    <Bookmark
                      className="h-3.5 w-3.5 transition-transform duration-150"
                      fill={saved[verse.id] ? "currentColor" : "none"}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => copyVerse(verse)}
                    aria-label="Copy verse"
                    className={`flex h-9 items-center gap-1.5 rounded-full border border-border bg-bg px-3 text-xs font-medium text-muted transition-all duration-150 hover:text-ink active:scale-95 sm:h-8 ${
                      pulseAction === `copy-${verse.id}` ? "animate-badge-pulse" : ""
                    }`}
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

        {/* What You Get Band */}
        <section id="what-you-get" className="border-t border-border bg-surface py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-warm sm:text-xs">
                What You Get
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-normal tracking-tight text-ink sm:mt-3 sm:text-4xl">
                Everything needed to read and understand.
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {CAPABILITIES.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-border bg-bg p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/20 sm:p-6"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Same Scroll, Better Feed Contrast Band */}
        <section id="same-scroll" className="border-t border-border py-14 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-warm sm:text-xs">
                Same Scroll · Better Feed
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-normal leading-tight tracking-tight text-ink sm:mt-3 sm:text-4xl">
                You already know how to scroll. Point your thumb at something calm.
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
                Instead of opening a dense wall of text or losing an hour to short-form
                noise, each swipe brings up a single verse with optional context right below.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-2xl border border-border bg-surface p-5 transition-transform duration-200 hover:-translate-y-0.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-faint">
                  Typical feed
                </p>
                <p className="mt-3 font-display text-lg text-ink">
                  Endless clips you forget tomorrow.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Built for rapid dopamine spikes and constant interruption.
                </p>
              </div>

              <div className="rounded-2xl border border-ink bg-ink p-5 text-bg transition-transform duration-200 hover:-translate-y-0.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-bg/70">
                  Verse feed
                </p>
                <p className="mt-3 font-display text-lg text-bg">
                  Two quiet minutes that stay with you.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-bg/80">
                  One verse per screen, with study notes whenever you tap.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Questions Answered Band */}
        <section id="questions" className="border-t border-border bg-surface py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-warm sm:text-xs">
              Questions, Answered
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-normal tracking-tight text-ink sm:mt-3 sm:text-4xl">
              Before you dive in.
            </h2>

            <div className="mt-8 divide-y divide-border border-t border-b border-border sm:mt-10">
              {ANSWERS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium text-ink sm:text-base"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="animate-study-unfold mt-3 pr-4 text-sm leading-relaxed text-muted sm:pr-8">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom Closing CTA */}
        <section className="border-t border-border py-14 text-center sm:py-20">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <h2 className="font-display text-2xl font-normal tracking-tight text-ink sm:text-4xl">
              Your next scroll could be steady and quiet.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Get Vedora on Google Play to read verse by verse with study notes on tap.
            </p>
            <div className="mt-6 flex flex-col items-stretch sm:mt-7 sm:flex-row sm:justify-center">
              <PlayStoreBadge size="lg" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-bg py-6 sm:py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-muted sm:flex-row sm:gap-4 sm:px-6">
          <span className="font-display text-base text-ink">Vedora</span>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink underline-offset-4 hover:underline"
          >
            Get on Google Play
          </a>
        </div>
      </footer>
    </div>
  );
}
