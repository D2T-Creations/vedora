"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS: Array<{ href: string; label: string; short: string }> = [
  { href: "/", label: "Feed", short: "TODAY" },
  { href: "/daily", label: "Daily", short: "DAILY" },
  { href: "/chapters", label: "Chapters", short: "CHAPTERS" },
  { href: "/saved", label: "Saved", short: "SAVED" },
  { href: "/search", label: "Search", short: "SEARCH" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop / tablet top nav */}
      <nav aria-label="Primary" className="hidden md:block">
        <ul className="flex items-center gap-1">
          {LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors ${
                    active
                      ? "bg-elevated text-saffron"
                      : "text-muted hover:bg-surface hover:text-cream"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile bottom bar, mirroring the app tab bar */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-sunken/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-1 text-[9px] font-semibold tracking-[0.08em] transition-colors ${
                    active ? "text-saffron" : "text-faint"
                  }`}
                >
                  <span aria-hidden="true" className="text-base leading-none">
                    {link.href === "/"
                      ? "✦"
                      : link.href === "/daily"
                        ? "☀"
                        : link.href === "/chapters"
                          ? "☰"
                          : link.href === "/saved"
                            ? "◇"
                            : "⌕"}
                  </span>
                  {link.short}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
