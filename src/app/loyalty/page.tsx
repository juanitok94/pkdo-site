import type { Metadata } from "next";
import Link from "next/link";
import { programs } from "@/lib/loyalty-programs";
import { ProgramCard } from "@/components/ProgramCard";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Brew Loyalty — Digital punch cards for local shops | Peachy Kean DevOps",
  description:
    "Your paper punch card, on your customers' phones. See the Brew Loyalty cards built for Asheville shops and try each one.",
  openGraph: {
    title: "Brew Loyalty by Peachy Kean DevOps",
    description:
      "Your paper punch card, on your customers' phones. No app to download.",
    url: "https://peachykeandev.com/loyalty",
    siteName: "Peachy Kean DevOps LLC",
    locale: "en_US",
    type: "website",
  },
};

const steps = [
  {
    title: "Customer signs up",
    body: "They scan your counter QR code, type a nickname and phone number, and their card opens. No app, no password.",
  },
  {
    title: "Staff add a punch",
    body: "On any phone or tablet, staff type the last 4 digits of the customer's number and tap Add Stamp.",
  },
  {
    title: "Reward unlocks",
    body: "The card fills up on the customer's phone, with a little celebration when the free item is earned.",
  },
];


export default function LoyaltyShowcase() {
  return (
    <>
      <SiteNav contactSubject="Brew Loyalty for my shop" />

      <main>
        {/* ── Hero ────────────────────────────────────── */}
        <section className="mx-auto max-w-[880px] px-5 pt-14 pb-14 sm:pt-20 sm:pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#bf5a38] mb-5">
            Brew Loyalty
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#3d3530] leading-[1.1] tracking-tight mb-6 max-w-[640px]">
            Your paper punch card, on your customers&rsquo; phones.
          </h1>
          <p className="text-lg text-[#1a1410] opacity-65 leading-relaxed max-w-[560px]">
            No app to download and nothing new at the register. It works for
            cafes, scoop shops, salons and any business with regulars. Open a
            card on your phone and try it.
          </p>
          <Link
            href="/pilot"
            className="inline-flex items-center mt-8 text-sm font-semibold px-6 py-3 rounded-full text-white hover:opacity-90 transition-opacity"
            style={{ background: "#bf5a38" }}
          >
            Start a pilot
          </Link>
        </section>

        {/* ── Programs ────────────────────────────────── */}
        <section id="programs" className="py-12 sm:py-16 bg-[#ede8df]">
          <div className="mx-auto max-w-[880px] px-5">
            <h2 className="text-sm font-bold text-[#3d3530] mb-6 uppercase tracking-[0.08em]">
              The cards
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {programs.map((p) => (
                <ProgramCard key={p.shop} p={p} />
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ────────────────────────────── */}
        <section className="mx-auto max-w-[880px] px-5 py-14 sm:py-20">
          <h2 className="text-sm font-bold text-[#3d3530] mb-8 uppercase tracking-[0.08em]">
            How it works at the counter
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: "#bf5a38" }}
                >
                  {i + 1}
                </span>
                <span className="font-semibold text-[#3d3530]">{s.title}</span>
                <span className="text-sm text-[#1a1410] opacity-65 leading-relaxed">
                  {s.body}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* ── CTA ─────────────────────────────────────── */}
        <section className="py-14 sm:py-16" style={{ background: "#3d3530" }}>
          <div className="mx-auto max-w-[880px] px-5 flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between">
            <div>
              <p className="text-2xl font-semibold text-[#f5f0e8] leading-snug mb-2">
                Want a card that looks like yours?
              </p>
              <p className="text-sm text-[#f5f0e8] opacity-60">
                We&rsquo;re taking a few pilot shops now, at $7 a month per
                location. Bring your paper card and we&rsquo;ll build the digital
                copy.
              </p>
            </div>
            <Link
              href="/pilot"
              className="inline-flex items-center justify-center text-sm font-semibold px-6 py-3 rounded-full text-white hover:opacity-90 transition-opacity flex-shrink-0"
              style={{ background: "#bf5a38" }}
            >
              Start a pilot
            </Link>
          </div>
        </section>

        {/* ── Related ─────────────────────────────────── */}
        <section className="mx-auto max-w-[880px] px-5 py-10">
          <p className="text-sm text-[#1a1410] opacity-65">
            Also from Peachy Kean:{" "}
            <Link
              href="/products#analytics"
              className="font-medium text-[#3d3530] underline underline-offset-4 hover:text-[#bf5a38]"
            >
              customer analytics
            </Link>{" "}
            and{" "}
            <Link
              href="/products#maps"
              className="font-medium text-[#3d3530] underline underline-offset-4 hover:text-[#bf5a38]"
            >
              map apps
            </Link>
            , including Haywood Hoppers, the West Asheville coffee passport.
          </p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
