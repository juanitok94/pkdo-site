import type { Metadata } from "next";
import Link from "next/link";
import { programs } from "@/lib/loyalty-programs";
import { mapAppGroups, mapAppCount, type MapApp } from "@/lib/map-apps";
import { ProgramCard } from "@/components/ProgramCard";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Products — Loyalty, analytics and map apps | Peachy Kean DevOps",
  description:
    "Digital punch cards, customer analytics and neighborhood map apps, built for independent local businesses.",
  openGraph: {
    title: "Peachy Kean DevOps products",
    description:
      "Digital punch cards, customer analytics and neighborhood map apps for independent local businesses.",
    url: "https://peachykeandev.com/products",
    siteName: "Peachy Kean DevOps LLC",
    locale: "en_US",
    type: "website",
  },
};

const BarChartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
    <line x1="2" y1="20" x2="22" y2="20" />
  </svg>
);

const UsersIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const MapIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const mapBadgeStyles: Record<MapApp["badge"], string> = {
  Live: "text-green-700 bg-green-50",
  New: "text-[#9a4628] bg-[#f6e3d9]",
  "Fan guide": "text-[#2f5d73] bg-[#e1edf2]",
  "Unofficial prototype": "text-[#3d3530] bg-[#ece8e2]",
};

const sectionKicker =
  "text-xs font-bold uppercase tracking-[0.18em] text-[#bf5a38] mb-3";
const sectionTitle =
  "text-2xl sm:text-3xl font-bold text-[#3d3530] leading-snug mb-3 max-w-[600px]";
const sectionIntro =
  "text-base text-[#1a1410] opacity-65 leading-relaxed max-w-[560px]";

function MapAppCard({ app }: { app: MapApp }) {
  return (
    <a
      href={app.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-2 rounded-2xl p-5 border bg-white border-[#e8e0d4] hover:shadow-md transition-shadow h-full"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[#bf5a38]">
          <MapIcon />
        </span>
        <span
          className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${mapBadgeStyles[app.badge]}`}
        >
          {app.badge}
        </span>
      </div>
      <span className="font-semibold text-[#3d3530] group-hover:text-[#bf5a38] transition-colors">
        {app.name}
      </span>
      <span className="text-[11px] uppercase tracking-[0.1em] text-[#bf5a38] font-semibold -mt-1">
        {app.place}
      </span>
      <span className="text-sm text-[#1a1410] opacity-65 leading-relaxed">
        {app.blurb}
      </span>
    </a>
  );
}

export default function ProductsPage() {
  return (
    <>
      <SiteNav />

      <main>
        {/* ── Hero ────────────────────────────────────── */}
        <section className="mx-auto max-w-[880px] px-5 pt-14 pb-12 sm:pt-20 sm:pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#bf5a38] mb-5">
            Products
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#3d3530] leading-[1.1] tracking-tight mb-6 max-w-[680px]">
            Loyalty, analytics and map apps for local businesses.
          </h1>
          <p className="text-lg text-[#1a1410] opacity-65 leading-relaxed max-w-[560px] mb-8">
            Bring customers back, learn who your best ones are, and put your
            street on the map. Everything opens in a phone&rsquo;s browser, with
            nothing to download.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Loyalty", href: "#loyalty" },
              { label: "Analytics", href: "#analytics" },
              { label: "Map apps", href: "#maps" },
            ].map((j) => (
              <a
                key={j.href}
                href={j.href}
                className="text-sm font-medium text-[#3d3530] bg-white border border-[#e8e0d4] px-4 py-2 rounded-full hover:border-[#bf5a38] hover:text-[#bf5a38] transition-colors"
              >
                {j.label}
              </a>
            ))}
          </div>
        </section>

        {/* ── Loyalty ─────────────────────────────────── */}
        <section id="loyalty" className="scroll-mt-14 py-12 sm:py-16 bg-[#ede8df]">
          <div className="mx-auto max-w-[880px] px-5">
            <p className={sectionKicker}>Brew Loyalty</p>
            <h2 className={sectionTitle}>
              Your paper punch card, on your customers&rsquo; phones.
            </h2>
            <p className={`${sectionIntro} mb-6`}>
              Customers scan a QR code at the counter and their card opens. Staff
              add stamps from any phone. Open any card below on your phone and
              try it.
            </p>
            <div className="flex gap-8 mb-8">
              <div>
                <div className="text-2xl font-bold text-[#3d3530] leading-none">
                  $7
                  <span className="text-sm font-medium opacity-60">/mo</span>
                </div>
                <div className="text-[10px] uppercase tracking-widest text-[#1a1410] opacity-50 mt-1.5">
                  Per location
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#3d3530] leading-none">
                  Open
                </div>
                <div className="text-[10px] uppercase tracking-widest text-[#1a1410] opacity-50 mt-1.5">
                  For pilot shops
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {programs.map((p) => (
                <ProgramCard key={p.shop} p={p} />
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/pilot"
                className="inline-flex items-center text-sm font-semibold px-6 py-3 rounded-full text-white hover:opacity-90 transition-opacity"
                style={{ background: "#bf5a38" }}
              >
                Start a pilot
              </Link>
            <p className="text-sm text-[#1a1410] opacity-75">
              <Link
                href="/loyalty"
                className="font-semibold text-[#3d3530] underline underline-offset-4 hover:text-[#bf5a38]"
              >
                See how Brew Loyalty works at the counter
              </Link>
            </p>
            </div>
          </div>
        </section>

        {/* ── Analytics ───────────────────────────────── */}
        <section id="analytics" className="scroll-mt-14 mx-auto max-w-[880px] px-5 py-12 sm:py-16">
          <p className={sectionKicker}>Analytics</p>
          <h2 className={sectionTitle}>Know your best customers. Bring them back.</h2>
          <p className={`${sectionIntro} mb-8`}>
            Your sales, website and loyalty data in one view, so you know who
            to thank, who to win back and where to spend your time.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <a
              href="https://haywood-analytics.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-3 rounded-2xl p-6 border bg-white border-[#e8e0d4] hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <span className="text-[#bf5a38]">
                  <BarChartIcon />
                </span>
                <span className="flex items-center gap-1 text-[10px] font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Live
                </span>
              </div>
              <span className="text-lg font-semibold text-[#3d3530] group-hover:text-[#bf5a38] transition-colors">
                Haywood Analytics
              </span>
              <span className="text-sm text-[#1a1410] opacity-65 leading-relaxed">
                Combines Square sales exports, website traffic and loyalty
                data to show who your most valuable customers are, with
                suggested next steps. Built for independent arts, retail and
                food businesses in Western North Carolina.
              </span>
              <span className="text-sm font-semibold text-[#3d3530] mt-1">
                Open Haywood Analytics &rarr;
              </span>
            </a>
            <Link
              href="/work"
              className="group flex flex-col gap-3 rounded-2xl p-6 border bg-white border-[#e8e0d4] hover:shadow-md transition-shadow"
            >
              <span className="text-[#bf5a38]">
                <UsersIcon />
              </span>
              <span className="text-lg font-semibold text-[#3d3530] group-hover:text-[#bf5a38] transition-colors">
                Custom customer analytics
              </span>
              <span className="text-sm text-[#1a1410] opacity-65 leading-relaxed">
                For Blue Spiral 1, a downtown Asheville gallery, we ranked the
                collector base by recency, frequency and spend, flagged
                high-value buyers going quiet, and set up web analytics.
              </span>
              <span className="text-sm font-semibold text-[#3d3530] mt-1">
                Read the case study &rarr;
              </span>
            </Link>
          </div>
        </section>

        {/* ── Map apps ────────────────────────────────── */}
        <section id="maps" className="scroll-mt-14 py-12 sm:py-16 bg-[#ede8df]">
          <div className="mx-auto max-w-[880px] px-5">
            <p className={sectionKicker}>Map apps</p>
            <h2 className={sectionTitle}>Put your street on the map.</h2>
            <p className={`${sectionIntro} mb-10`}>
              {mapAppCount} map apps we&rsquo;ve built, from neighborhood coffee
              passports to multi-state road trips. Open any of them on your
              phone.
            </p>
            <div className="flex flex-col gap-12">
              {mapAppGroups.map((g) => (
                <div key={g.id}>
                  <h3 className="text-sm font-bold text-[#3d3530] uppercase tracking-[0.08em] mb-1">
                    {g.title}
                  </h3>
                  <p className="text-sm text-[#1a1410] opacity-65 mb-5">{g.intro}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {g.apps.map((a) => (
                      <MapAppCard key={a.href} app={a} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ─────────────────────────────────────── */}
        <section className="py-14 sm:py-16" style={{ background: "#3d3530" }}>
          <div className="mx-auto max-w-[880px] px-5 flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between">
            <div>
              <p className="text-2xl font-semibold text-[#f5f0e8] leading-snug mb-2">
                Want one for your shop?
              </p>
              <p className="text-sm text-[#f5f0e8] opacity-60">
                We&rsquo;re taking a few pilot shops now. Tell us what you have today and we&rsquo;ll show you what we&rsquo;d build.
              </p>
            </div>
            <a
              href="mailto:john@peachykeandev.com?subject=Peachy%20Kean%20for%20my%20business"
              className="inline-flex items-center justify-center text-sm font-semibold px-6 py-3 rounded-full text-white hover:opacity-90 transition-opacity flex-shrink-0"
              style={{ background: "#bf5a38" }}
            >
              Get in touch
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
