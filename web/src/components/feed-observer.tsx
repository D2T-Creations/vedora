"use client";

import { useEffect, useRef } from "react";

import { recordVerseRead } from "@/components/feed-stats";
import { saveLastReadVerseRef } from "@/lib/storage";

/**
 * Observes feed sections: persists the last-read verse and records
 * reading activity for the streak/goal card. Rendering of the feed
 * itself stays server-side.
 */
export default function FeedObserver() {
  const lastRecorded = useRef<string | null>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-verse-ref]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const ref = entry.target.getAttribute("data-verse-ref");
          if (!ref || ref === lastRecorded.current) continue;
          lastRecorded.current = ref;
          saveLastReadVerseRef(ref);
          recordVerseRead(ref);
          window.dispatchEvent(new Event("vedora:read-activity"));
        }
      },
      { threshold: 0.6 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return null;
}
