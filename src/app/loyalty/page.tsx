import type { Metadata } from "next";
import Link from "next/link";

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
    images: [
      {
        url: "https://peachykeandev.com/loyalty/og.png",
        width: 1200,
        height: 630,
        alt: "Brew Loyalty digital punch card by Peachy Kean DevOps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brew Loyalty by Peachy Kean DevOps",
    description:
      "Your paper punch card, on your customers' phones. No app to download.",
    images: ["https://peachykeandev.com/loyalty/og.png"],
  },
};

type Program = {
  shop: string;
  card: string;
  where: string;
  reward: string;
  blurb: string;
  badge: "Template" | "Live" | "Pilot preview" | "Demo";
  image: string;
  /** Panel color behind the card picture, taken from the shop's own branding. */
  panel: string;
  href: string;
  cta: string;
  extra?: { label: string; href: string };
};

const programs: Program[] = [
  {
    shop: "Odd's Cafe",
    card: "Odds Perk Pass",
    where: "West Asheville",
    reward: "Buy 9 coffee or tea drinks, get the 10th free",
    blurb:
      "Our first shop. Customers sign up at the counter and baristas add stamps from a shared phone.",
    badge: "Live",
    image: "/loyalty/odds.jpg",
    panel: "#8a2420",
    href: "https://brew-loyalty-mvp.vercel.app",
    cta: "See the sign-up page",
  },
  {
    shop: "The Hop",
    card: "Ice Cream Club",
    where: "Asheville",
    reward: "Free scoop after your 7th visit",
    blurb:
      "Not just coffee. A redrawn copy of The Hop's paper club card, with a staff screen to punch and redeem.",
    badge: "Demo",
    image: "/loyalty/the-hop.jpg",
    panel: "#7fbfa4",
    href: "https://brew-loyalty-mvp-git-the-hop-demo-john-keans-projects.vercel.app/the-hop",
    cta: "Try the demo",
    extra: {
      label: "Staff screen",
      href: "https://brew-loyalty-mvp-git-the-hop-demo-john-keans-projects.vercel.app/the-hop/staff",
    },
  },
  {
    shop: "Flora & Forage",
    card: "Coffee/Tea Punch Card",
    where: "Haywood Road, West Asheville",
    reward: "Buy 9, get the 10th free",
    blurb:
      "A digital copy of Flora's paper card. The paper card keeps working alongside it.",
    badge: "Pilot preview",
    image: "/loyalty/flora.jpg",
    panel: "#2b2a28",
    href: "https://brew-loyalty-mvp-git-forage-tenant-john-keans-projects.vercel.app/flora-forage",
    cta: "See the card",
  },
  {
    shop: "Your shop here",
    card: "White-label card",
    where: "Any independent shop",
    reward: "Buy 9, get the 10th free",
    blurb:
      "The starting point for every shop. We swap in your logo, colors, wording and reward so it looks like your paper card.",
    badge: "Template",
    image: "/loyalty/generic.jpg",
    panel: "#bf5a38",
    href: "https://brew-loyalty-demo.vercel.app",
    cta: "Try the template",
  },
];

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

const badgeStyles: Record<Program["badge"], string> = {
  Template: "text-[#3d3530] bg-[#ece8e2]",
  Live: "text-green-700 bg-green-50",
  "Pilot preview": "text-[#9a4628] bg-[#f6e3d9]",
  Demo: "text-[#2f5d73] bg-[#e1edf2]",
};

function ProgramCard({ p }: { p: Program }) {
  return (
    <article className="flex flex-col rounded-2xl border border-[#e8e0d4] bg-white overflow-hidden h-full">
      <a
        href={p.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center px-8 py-7"
        style={{ background: p.panel }}
        aria-label={`Open the ${p.shop} card`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.image}
          alt={`${p.shop} ${p.card} sign-up screen`}
          className="block w-[78%] max-w-[300px] h-auto rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.28)] ring-1 ring-black/10 transition-transform duration-200 group-hover:-translate-y-0.5"
          loading="lazy"
        />
      </a>
      <div className="flex flex-col gap-3 p-5 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-semibold text-[#3d3530]">{p.shop}</h3>
          <span
            className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${badgeStyles[p.badge]}`}
          >
            {p.badge}
          </span>
        </div>
        <p className="text-xs uppercase tracking-[0.12em] text-[#bf5a38] font-semibold -mt-1">
          {p.card} &middot; {p.where}
        </p>
        <p className="text-sm font-medium text-[#3d3530]">{p.reward}</p>
        <p className="text-sm text-[#1a1410] opacity-65 leading-relaxed flex-1">
          {p.blurb}
        </p>
        <div className="flex items-center gap-4 pt-1">
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-semibold px-4 py-2 rounded-full text-white hover:opacity-90 transition-opacity"
            style={{ background: "#3d3530" }}
          >
            {p.cta}
          </a>
          {p.extra && (
            <a
              href={p.extra.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#3d3530] underline underline-offset-4 hover:text-[#bf5a38]"
            >
              {p.extra.label}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function LoyaltyShowcase() {
  return (
    <>
      {/* ── Nav ─────────────────────────────────────── */}
      <nav
        className="sticky top-0 z-50 border-b border-[#e0d8cc]"
        style={{ background: "#f5f0e8" }}
      >
        <div className="mx-auto max-w-[880px] px-5 h-14 flex items-center justify-between">
          <Link href="/" aria-label="Peachy Kean DevOps home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/peachy-kean-logo.svg"
              alt="Peachy Kean DevOps"
              style={{ height: "40px", width: "auto" }}
            />
          </Link>
          <div className="flex items-center gap-3 sm:gap-6">
            <Link
              href="/#products"
              className="text-sm font-medium text-[#3d3530] hover:text-[#bf5a38] transition-colors"
            >
              Products
            </Link>
            <Link
              href="/work"
              className="text-sm font-medium text-[#3d3530] hover:text-[#bf5a38] transition-colors"
            >
              Work
            </Link>
            <a
              href="mailto:john@peachykeandev.com?subject=Brew%20Loyalty%20for%20my%20shop"
              className="text-sm font-semibold px-4 py-2 rounded-full text-white hover:opacity-90 transition-opacity"
              style={{ background: "#bf5a38" }}
            >
              Get in touch
            </a>
          </div>
        </div>
      </nav>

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
            No app to download and nothing new at the register. Each card
            below was built for a local shop. Open one on your phone and try
            it.
          </p>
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
                Bring your paper card and we&rsquo;ll build the digital copy.
              </p>
            </div>
            <a
              href="mailto:john@peachykeandev.com?subject=Brew%20Loyalty%20for%20my%20shop"
              className="inline-flex items-center justify-center text-sm font-semibold px-6 py-3 rounded-full text-white hover:opacity-90 transition-opacity flex-shrink-0"
              style={{ background: "#bf5a38" }}
            >
              Get in touch
            </a>
          </div>
        </section>

        {/* ── Related ─────────────────────────────────── */}
        <section className="mx-auto max-w-[880px] px-5 py-10">
          <p className="text-sm text-[#1a1410] opacity-65">
            Also from Peachy Kean:{" "}
            <a
              href="https://wavl-guide.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#3d3530] underline underline-offset-4 hover:text-[#bf5a38]"
            >
              Haywood Hoppers
            </a>
            , the West Asheville coffee passport.
          </p>
        </section>
      </main>

      {/* ── Footer ──────────────────────────────────── */}
      <footer
        className="border-t border-[#e0d8cc]"
        style={{ background: "#f5f0e8" }}
      >
        <div className="mx-auto max-w-[880px] px-5 py-8">
          <p className="text-xs text-[#1a1410] opacity-45 text-center">
            &copy; 2026 Peachy Kean DevOps LLC &middot; Asheville, NC &middot;{" "}
            <a
              href="mailto:john@peachykeandev.com"
              className="hover:text-[#bf5a38] hover:opacity-100 transition-colors"
            >
              john@peachykeandev.com
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
