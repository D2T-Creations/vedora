import type { MetadataRoute } from "next";

import { getAllTerms, getAllVerses, getGitaChapters } from "@/lib/gita";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/daily`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/chapters`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/search`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/settings`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const chapterRoutes: MetadataRoute.Sitemap = getGitaChapters().map((chapter) => ({
    url: `${SITE_URL}/chapters/${chapter.n}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const verseRoutes: MetadataRoute.Sitemap = getAllVerses().map((verse) => ({
    url: `${SITE_URL}/verse/${verse.ref}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const topicRoutes: MetadataRoute.Sitemap = getAllTerms().map((term) => ({
    url: `${SITE_URL}/topics/${term.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...chapterRoutes, ...verseRoutes, ...topicRoutes];
}
