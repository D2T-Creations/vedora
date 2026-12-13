"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

import ClientVerseCard from "@/components/client-verse-card";
import { recordVerseRead } from "@/components/feed-stats";
import type { Verse } from "@/lib/verse-types";
import { getLastReadVerseRef, saveLastReadVerseRef } from "@/lib/storage";

interface WireItem {
  verse: Verse;
  index: number;
  chapterEnglish: string;
}

interface FeedResponse {
  index: number;
  total: number;
  items: WireItem[];
}

const BEFORE = 2;
const AFTER = 3;

function windowFrom(center: number, all: Map<number, WireItem>): WireItem[] {
  const items: WireItem[] = [];
  for (let i = center - BEFORE; i <= center + AFTER; i += 1) {
    const item = all.get(i);
    if (item) items.push(item);
  }
  return items;
}

async function fetchWindow(index: number): Promise<FeedResponse> {
  const res = await fetch(`/api/feed?index=${index}`, { cache: "force-cache" });
  if (!res.ok) throw new Error(`Feed request failed: ${res.status}`);
  return (await res.json()) as FeedResponse;
}

function VerseCard({ item, total }: { item: WireItem; total: number }) {
  const { verse, index, chapterEnglish } = item;
  const counter = `${String(index + 1).padStart(3, "0")} / ${total}`;

  return (
    <section
      data-verse-ref={verse.ref}
      data-index={index}
      aria-label={`Bhagavad Gita verse ${verse.ref}`}
      className="flex h-full snap-start snap-always items-stretch justify-center px-4 pt-4 pb-2 sm:px-6"
    >
      <div className="relative flex w-full max-w-3xl flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface px-5 py-6 shadow-2xl shadow-black/40 sm:px-9 sm:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-saffron/10 to-transparent"
        />
        <div className="relative flex items-center justify-between">
          <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-gold">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-saffron" />
            BHAGAVAD GITA
          </p>
          <p className="text-[11px] font-medium tracking-[0.14em] text-faint">{counter}</p>
        </div>

        <div className="relative py-6 text-center sm:py-8">
          <p className="text-[11px] font-medium tracking-[0.18em] text-muted uppercase">
            Chapter {verse.chapter} · {chapterEnglish}
          </p>
          <Link
            href={`/verse/${verse.ref}`}
            className="mt-2 inline-block text-sm font-semibold tracking-[0.14em] text-saffron underline-offset-4 hover:underline"
          >
            VERSE {verse.ref} · VIEW DETAILS
          </Link>

          <div aria-hidden="true" className="my-7 flex items-center justify-center gap-3 sm:my-8">
            <span className="h-px w-10 bg-gold-dim" />
            <span className="text-xs text-gold">✦</span>
            <span className="h-px w-10 bg-gold-dim" />
          </div>

          <p lang="sa" className="verse-sanskrit px-2 font-deva text-cream">
            {verse.sanskrit}
          </p>
          <p className="mx-auto mt-5 max-w-xl text-[13px] leading-6 text-[#8994a8] italic">
            {verse.iast}
          </p>

          <div className="mx-auto mt-8 max-w-xl border-t border-border-soft pt-6">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-saffron">
              MEANING
            </p>
            <ClientVerseCard verse={verse} />
          </div>
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <p className="text-[10px] font-medium tracking-[0.16em] text-faint uppercase">
            {verse.speaker} speaks
          </p>
          <p aria-hidden="true" className="text-faint">
            ↓
          </p>
        </div>
      </div>
    </section>
  );
}

interface ReelsFeedProps {
  initialItems: WireItem[];
  initialIndex: number;
  total: number;
}

export default function ReelsFeed({ initialItems, initialIndex, total }: ReelsFeedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cacheRef = useRef<Map<number, WireItem>>(
    new Map(initialItems.map((item) => [item.index, item])),
  );
  const fetchingRef = useRef<Set<number>>(new Set());
  const activeIndexRef = useRef(initialIndex);

  const [windowItems, setWindowItems] = useState<WireItem[]>(initialItems);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [loadingEdge, setLoadingEdge] = useState(false);
  const [error, setError] = useState("");

  const ensureWindow = useCallback(
    async (center: number) => {
      const clamped = Math.max(0, Math.min(total - 1, center));
      let complete = true;
      for (let i = clamped - BEFORE; i <= clamped + AFTER; i += 1) {
        if (i < 0 || i >= total) continue;
        if (!cacheRef.current.has(i)) {
          complete = false;
          break;
        }
      }
      if (!complete && !fetchingRef.current.has(clamped)) {
        fetchingRef.current.add(clamped);
        setLoadingEdge(true);
        try {
          const data = await fetchWindow(clamped);
          for (const item of data.items) cacheRef.current.set(item.index, item);
          setError("");
        } catch {
          setError("Could not load nearby verses. Scroll again to retry.");
        } finally {
          fetchingRef.current.delete(clamped);
          setLoadingEdge(false);
        }
      }
      setWindowItems(windowFrom(activeIndexRef.current, cacheRef.current));
    },
    [total],
  );

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      const container = containerRef.current;
      if (!container) return;
      const target = container.querySelector<HTMLElement>(`[data-index="${clamped}"]`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        void ensureWindow(clamped).then(() => {
          requestAnimationFrame(() => {
            containerRef.current
              ?.querySelector<HTMLElement>(`[data-index="${clamped}"]`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        });
      }
    },
    [ensureWindow, total],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const top = container.scrollTop;
        const height = container.clientHeight || 1;
        const idx = Math.max(0, Math.min(total - 1, Math.round(top / height)));
        if (idx === activeIndexRef.current) return;
        activeIndexRef.current = idx;
        setActiveIndex(idx);
        const item = cacheRef.current.get(idx);
        if (item) {
          saveLastReadVerseRef(item.verse.ref);
          recordVerseRead(item.verse.ref);
          window.dispatchEvent(new Event("vedora:read-activity"));
        }
        void ensureWindow(idx);
      });
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ensureWindow, total]);

  // Resume: jump to last-read verse (fetch its window if needed).
  const resumedRef = useRef(false);
  useEffect(() => {
    if (resumedRef.current) return;
    resumedRef.current = true;
    const container = containerRef.current;
    if (!container || window.location.hash) return;

    const savedRef = getLastReadVerseRef();
    if (!savedRef) return;

    const scrollToIndex = (idx: number) => {
      containerRef.current
        ?.querySelector<HTMLElement>(`[data-index="${idx}"]`)
        ?.scrollIntoView({ block: "start", behavior: "auto" });
    };

    void (async () => {
      try {
        const res = await fetch(
          `/api/feed?ref=${encodeURIComponent(savedRef)}`,
          { cache: "force-cache" },
        );
        if (!res.ok) return;
        const data = (await res.json()) as FeedResponse;
        for (const item of data.items) cacheRef.current.set(item.index, item);
        if (data.index === activeIndexRef.current) {
          scrollToIndex(data.index);
          return;
        }
        activeIndexRef.current = data.index;
        setActiveIndex(data.index);
        setWindowItems(windowFrom(data.index, cacheRef.current));
        requestAnimationFrame(() => scrollToIndex(data.index));
      } catch {
        // Resume is best-effort; feed stays at first window.
      }
    })();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        goTo(activeIndexRef.current + 1);
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        goTo(activeIndexRef.current - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(total - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, total]);

  const isFirst = activeIndex <= 0;
  const isLast = activeIndex >= total - 1;
  const firstIndex = windowItems[0]?.index ?? 0;
  const lastIndex = windowItems[windowItems.length - 1]?.index ?? 0;

  return (
    <div className="relative">
      <div
        ref={containerRef}
        tabIndex={0}
        aria-label="Bhagavad Gita verse feed. Use arrow keys or scroll to move between verses."
        className="snap-feed h-[calc(100dvh-4rem)] min-h-[520px] overflow-y-auto outline-none"
      >
        {windowItems.map((item) => (
          <div key={item.verse.ref} className="h-full">
            <VerseCard item={item} total={total} />
          </div>
        ))}

        {isLast && (
          <div className="flex h-full snap-start snap-always flex-col items-center justify-center px-6 text-center">
            <p aria-hidden="true" className="text-3xl text-gold">
              ✦
            </p>
            <p className="mt-4 text-lg font-semibold text-text">
              You have reached the last verse.
            </p>
            <p className="mt-1 max-w-sm text-sm leading-6 text-muted">
              Bhagavad Gita 18.78 — the end of the conversation. Begin again
              anywhere with the chapter index.
            </p>
            <button
              type="button"
              onClick={() => goTo(0)}
              className="mt-6 inline-flex min-h-11 cursor-pointer items-center rounded-full border border-gold-dim px-6 text-[11px] font-semibold tracking-[0.14em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
            >
              ↑ BACK TO 1.1
            </button>
          </div>
        )}

        {loadingEdge && (
          <p aria-live="polite" className="py-3 text-center text-xs text-faint">
            Loading nearby verses…
          </p>
        )}
        {error && (
          <p role="alert" className="py-3 text-center text-xs text-saffron">
            {error}
          </p>
        )}
      </div>

      <div className="pointer-events-none absolute inset-y-0 right-3 z-10 hidden flex-col items-center justify-center gap-3 sm:flex">
        <button
          type="button"
          onClick={() => goTo(activeIndexRef.current - 1)}
          disabled={isFirst}
          aria-label="Previous verse"
          className="pointer-events-auto inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/90 text-lg text-gold shadow-lg backdrop-blur transition-colors hover:border-gold-dim disabled:cursor-not-allowed disabled:opacity-35"
        >
          ↑
        </button>
        <button
          type="button"
          onClick={() => goTo(activeIndexRef.current + 1)}
          disabled={isLast}
          aria-label="Next verse"
          className="pointer-events-auto inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/90 text-lg text-gold shadow-lg backdrop-blur transition-colors hover:border-gold-dim disabled:cursor-not-allowed disabled:opacity-35"
        >
          ↓
        </button>
      </div>

      <div className="flex items-center justify-between px-5 pt-3 sm:px-8">
        <p className="text-[10px] font-medium tracking-[0.18em] text-faint">
          SCROLL · ↑↓ KEYS · FOR NEXT VERSE
        </p>
        <p
          aria-live="polite"
          className="text-[11px] font-medium tracking-[0.14em] text-faint tabular-nums"
        >
          {activeIndex + 1} / {total}
          {firstIndex > 0 || lastIndex < total - 1 ? (
            <span className="ml-2 text-faint/70">
              ({firstIndex + 1}–{lastIndex + 1} loaded)
            </span>
          ) : null}
        </p>
      </div>

      <div className="flex justify-center gap-2 pb-2 sm:hidden">
        <button
          type="button"
          onClick={() => goTo(activeIndexRef.current - 1)}
          disabled={isFirst}
          aria-label="Previous verse"
          className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border bg-surface px-5 text-[11px] font-semibold tracking-[0.12em] text-gold disabled:opacity-35"
        >
          ← PREV
        </button>
        <button
          type="button"
          onClick={() => goTo(activeIndexRef.current + 1)}
          disabled={isLast}
          aria-label="Next verse"
          className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border bg-surface px-5 text-[11px] font-semibold tracking-[0.12em] text-gold disabled:opacity-35"
        >
          NEXT →
        </button>
      </div>
    </div>
  );
}
