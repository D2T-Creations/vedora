"use client";

import { useEffect } from "react";

import { getLastReadVerseRef } from "@/lib/storage";

/** On first load, scroll the feed back to the last-read verse. */
export default function FeedResume() {
  useEffect(() => {
    const ref = getLastReadVerseRef();
    if (!ref) return;
    if (window.location.hash) return;
    const target = document.querySelector<HTMLElement>(
      `[data-verse-ref="${CSS.escape(ref)}"]`,
    );
    if (target) {
      target.scrollIntoView({ block: "start", behavior: "auto" });
    }
  }, []);

  return null;
}
