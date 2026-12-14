import type { Metadata } from "next";
import {
  Fraunces,
  Inter,
  Noto_Sans_Devanagari,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSerifDeva = Noto_Serif_Devanagari({
  variable: "--font-noto-serif-deva",
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoSansDeva = Noto_Sans_Devanagari({
  variable: "--font-noto-sans-deva",
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vedora — One Verse at a Time",
  description:
    "Read the Bhagavad Gita as a calm, vertical verse-by-verse feed with Vedora. Tap any verse for plain meaning, original words, historical context, and daily reflection.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${notoSerifDeva.variable} ${notoSansDeva.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg font-sans text-ink selection:bg-ink selection:text-bg">
        {children}
      </body>
    </html>
  );
}
