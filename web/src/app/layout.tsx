import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari, Noto_Serif_Devanagari } from "next/font/google";
import Link from "next/link";

import { PreferencesProvider } from "@/components/preferences";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-serif-deva",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-sans-deva",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vedora — Bhagavad Gita, one verse at a time",
    template: "%s · Vedora",
  },
  description:
    "Read all 700 verses of the Bhagavad Gita in Sanskrit with English and Hindi meanings. Daily verse, chapters, search and saved verses — no account needed.",
  applicationName: "Vedora",
  keywords: [
    "Bhagavad Gita",
    "Vedora",
    "Gita verses",
    "Sanskrit",
    "daily verse",
    "shloka",
  ],
  openGraph: {
    type: "website",
    siteName: "Vedora",
    title: "Vedora — Bhagavad Gita, one verse at a time",
    description:
      "Ancient wisdom. Everyday clarity. Read the Gita verse by verse in Sanskrit, English and Hindi.",
  },
  twitter: {
    card: "summary",
    title: "Vedora — Bhagavad Gita, one verse at a time",
    description:
      "Ancient wisdom. Everyday clarity. Read the Gita verse by verse in Sanskrit, English and Hindi.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSerifDevanagari.variable} ${notoSansDevanagari.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-bg text-text">
        <PreferencesProvider>
          <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
            <div className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
              <Link href="/" className="shrink-0" aria-label="Vedora home">
                <span className="text-xl font-semibold tracking-tight text-text">
                  vedora<span className="text-saffron">.</span>
                </span>
                <span className="mt-0.5 block text-[8px] font-medium tracking-[0.22em] text-faint">
                  ANCIENT WISDOM. EVERYDAY CLARITY.
                </span>
              </Link>

              <SiteNav />

              <Link
                href="/settings"
                aria-label="Reading settings"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border-soft bg-elevated text-lg text-gold transition-colors hover:border-gold-dim md:hidden"
              >
                <span aria-hidden="true">ॐ</span>
              </Link>
            </div>
          </header>

          <div className="flex flex-1 flex-col">{children}</div>

          <SiteFooter />
        </PreferencesProvider>
      </body>
    </html>
  );
}
