import type { Metadata } from "next";
import Link from "next/link";

import SettingsPanel from "@/components/settings-panel";

export const metadata: Metadata = {
  title: "Settings",
  description:
    "Reading language, verse text size and your on-device data — saved verses, progress and preferences stay in this browser.",
};

export default function SettingsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/"
        className="inline-block pb-6 text-[11px] font-semibold tracking-[0.16em] text-gold underline-offset-4 hover:underline"
      >
        ‹ BACK TO FEED
      </Link>
      <p className="text-[10px] font-semibold tracking-[0.2em] text-saffron">
        MAKE SPACE FOR WISDOM
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Settings.</h1>
      <p className="mt-2 text-sm leading-6 text-muted">
        A gentle reading space, tuned to you. Everything here stays on this
        device.
      </p>
      <div className="mt-8">
        <SettingsPanel />
      </div>
      <p className="mt-10 text-center text-[9px] font-medium tracking-[0.2em] text-faint">
        VEDORA · ANCIENT WISDOM. EVERYDAY CLARITY.
      </p>
    </main>
  );
}
