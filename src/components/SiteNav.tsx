"use client";

import Link from "next/link";
import { useState } from "react";

type NavLink = { label: string; short?: string; href: string };

/** Shown on every screen size. Money-makers first. */
const primary: NavLink[] = [
  { label: "Loyalty", href: "/loyalty" },
  { label: "Analytics", href: "/products#analytics" },
  { label: "Map apps", short: "Maps", href: "/products#maps" },
];

/** Shown inline on wider screens, and in the menu on phones. */
const secondary: NavLink[] = [{ label: "Work", href: "/work" }];

const linkClass =
  "text-[13px] sm:text-sm font-medium text-[#3d3530] hover:text-[#bf5a38] transition-colors";

export function SiteNav({
  maxWidth = 880,
  contactSubject,
  accent = "#bf5a38",
}: {
  maxWidth?: number;
  /** Optional subject line for the Get in touch email. */
  contactSubject?: string;
  /** Background color of the Get in touch button. */
  accent?: string;
}) {
  const [open, setOpen] = useState(false);
  const mailto = contactSubject
    ? `mailto:john@peachykeandev.com?subject=${encodeURIComponent(contactSubject)}`
    : "mailto:john@peachykeandev.com";

  return (
    <nav
      className="sticky top-0 z-50 border-b border-[#e0d8cc]"
      style={{ background: "#f5f0e8" }}
    >
      <div
        className="mx-auto px-5 h-14 flex items-center justify-between gap-3"
        style={{ maxWidth }}
      >
        <Link href="/" aria-label="Peachy Kean DevOps home" className="flex-shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/peachy-kean-logo.svg"
            alt="Peachy Kean DevOps"
            className="h-7 sm:h-10 w-auto"
          />
        </Link>

        <div className="flex items-center gap-2.5 sm:gap-6 whitespace-nowrap">
          {primary.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass}>
              {l.short ? (
                <>
                  <span className="sm:hidden">{l.short}</span>
                  <span className="hidden sm:inline">{l.label}</span>
                </>
              ) : (
                l.label
              )}
            </Link>
          ))}
          {secondary.map((l) => (
            <Link key={l.href} href={l.href} className={`${linkClass} hidden sm:inline`}>
              {l.label}
            </Link>
          ))}
          <a
            href={mailto}
            className="hidden sm:inline-flex text-sm font-semibold px-4 py-2 rounded-full text-white hover:opacity-90 transition-opacity"
            style={{ background: accent }}
          >
            Get in touch
          </a>

          {/* Phone menu */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="sm:hidden -mr-2 p-2 text-[#3d3530] hover:text-[#bf5a38]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="site-menu" className="sm:hidden border-t border-[#e0d8cc]">
          <div className="px-5 py-4 flex flex-col gap-4">
            {secondary.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-[#3d3530]"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#about"
              onClick={() => setOpen(false)}
              className="text-base font-medium text-[#3d3530]"
            >
              About
            </Link>
            <a
              href={mailto}
              className="self-start text-sm font-semibold px-4 py-2 rounded-full text-white"
              style={{ background: accent }}
            >
              Get in touch
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
