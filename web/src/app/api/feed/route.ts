import { NextResponse } from "next/server";

import { getFeedTotal, getFeedWindow, getVerseIndex } from "@/lib/gita";

/**
 * GET /api/feed?index=N
 * Returns a bounded window (2 before, active, 3 after) for the reels pager.
 * Also accepts ?ref=2.47 as an alternative to index.
 */
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ref = searchParams.get("ref");
  const rawIndex = searchParams.get("index");

  let index = -1;
  if (ref) {
    index = getVerseIndex(ref);
  } else if (rawIndex !== null) {
    const parsed = Number.parseInt(rawIndex, 10);
    index = Number.isInteger(parsed) ? parsed : -1;
  }

  const total = getFeedTotal();
  if (index < 0 || index >= total) {
    return NextResponse.json(
      { error: "Verse index out of range", total },
      { status: 400 },
    );
  }

  const items = getFeedWindow(index);
  return NextResponse.json(
    { index, total, items },
    {
      headers: {
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    },
  );
}
