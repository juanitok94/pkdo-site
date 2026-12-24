import type { Metadata } from "next";
import { linkPreview } from "@/lib/link-preview";
import Link from "next/link";
import { programs } from "@/lib/loyalty-programs";
import { ProgramCard } from "@/components/ProgramCard";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { PunchCard } from "@/components/PunchCard";
import { WalkthroughVideo } from "@/components/WalkthroughVideo";

export const metadata: Metadata = {
  title: "Brew Loyalty — Digital punch cards for local shops | Peachy Kean DevOps",
  description:
    "Your paper punch card, on your customers' phones. See the Brew Loyalty cards built for Asheville shops and try each one.",
  ...linkPreview({
    title: "Brew Loyalty by Peachy Kean DevOps",
    description:
      "Your paper punch card, on your customers' phones. No app to download. Free for 28 days, then $19 a month.",
    path: "/loyalty",
    image: "loyalty",
  }),
};

/** Barista-first walkthrough clip (portrait, 20 seconds, no sound). */
const WALKTHROUGH_VIDEO = "/loyalty/walkthrough.mp4";
const WALKTHROUGH_POSTER = "/loyalty/walkthrough.jpg";

const walkthroughSteps = [
  "The barista types the last 4 digits of the customer's number.",
  "One tap adds a stamp, and a wrong tap is just as quick to undo.",
  "The customer's card fills up on their phone.",
  "New customers scan the counter QR code and sign up with no app.",
];

const SAMPLE_CARD = "https://brew-loyalty-demo.vercel.app";

const proof = [
  "Seen at Odd's Cafe, Haywood Road, West Asheville",
  "28 days free, then $19 a month",
  "No app for your customers",
];

const foundingPerks = [
  {
    title: "We set it up for you",
    body: "Your logo, colors, wording and reward, so it looks like the paper card your regulars already know.",
  },
  {
    title: "Paper stamps move over on day one",
    body: "We copy your customers' paper stamps onto their digital cards, so nobody starts from zero.",
  },
  {
    title: "Nothing new to buy",
    body: "Staff add stamps from a phone or tablet you already have. Your paper card keeps working alongside it.",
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

const answers = [
  {
    q: "My paper cards work fine.",
    a: "Keep them. The paper card still works, and the digital card lives under the customer's phone number, so a lost card no longer means lost stamps.",
  },
  {
    q: "Will it slow my staff down?",
    a: "Staff type the last 4 digits of the customer's number and tap Add Stamp, on any phone or tablet you already have.",
  },
  {
    q: "Do customers need an app?",
    a: "No app and no password. They scan a QR code and enter a nickname and phone number.",
  },
  {
    q: "What does it cost?",
    a: "$19 a month per location, after a 28-day free trial. No card needed to start.",
  },
];

const eyebrow =
  "text-xs font-bold uppercase tracking-[0.18em] text-[#bf5a38]";
const h2 =
  "text-[28px] sm:text-[32px] font-bold text-[#3d3530] leading-[1.15] tracking-tight";
const body = "text-base sm:text-lg text-[#1a1410]/65 leading-relaxed";
const primaryBtn =
  "inline-flex items-center justify-center text-sm font-semibold px-6 py-3 rounded-full text-white bg-[#bf5a38] hover:opacity-90 transition-opacity";
const secondaryBtn =
  "inline-flex items-center justify-center text-sm font-semibold px-6 py-3 rounded-full text-[#3d3530] border border-[#3d3530]/25 hover:border-[#3d3530] transition-colors";

export default function LoyaltyShowcase() {
  return (
    <>
      <SiteNav contactSubject="Brew Loyalty for my shop" />

      <main>
        {/* ── Hero ────────────────────────────────────── */}
        <section className="mx-auto max-w-[880px] px-5 pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-10 md:gap-12 items-center">
            <div>
              <p className={`${eyebrow} mb-5`}>Brew Loyalty</p>
              <h1 className="text-4xl sm:text-5xl font-bold text-[#3d3530] leading-[1.1] tracking-tight mb-5">
                Your paper punch card, on your customers&rsquo; phones.
              </h1>
              <p className={`${body} max-w-[520px]`}>
                No app to download and nothing new at the register. It works
                for cafes, scoop shops, salons and any business with regulars.
              </p>
              <div className="flex flex-wrap gap-3 mt-7">
                <Link href="/pilot" data-track="founding_shop_click" data-track-label="hero" className={primaryBtn}>
                  Become a founding shop
                </Link>
                <a href={SAMPLE_CARD} target="_blank" rel="noopener noreferrer" className={secondaryBtn} data-track="sample_card_click" data-track-label="hero">
                  Try a sample card
                </a>
              </div>
              <ul className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-x-5 gap-y-2">
                {proof.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-[#3d3530]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#bf5a38]" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="max-w-[380px] w-full mx-auto md:mx-0">
              <PunchCard />
            </div>
          </div>
        </section>

        {/* ── Founding shops ──────────────────────────── */}
        <section id="founding" className="bg-[#ede8df] py-10 sm:py-14">
          <div className="mx-auto max-w-[880px] px-5">
            <p className={`${eyebrow} mb-4`}>Founding shops</p>
            <h2 className={`${h2} max-w-[620px] mb-4`}>
              We&rsquo;re looking for three founding shops in Asheville.
            </h2>
            <p className={`${body} max-w-[600px] mb-8`}>
              Founding shops get setup done for them, including moving their
              paper stamps over on day one.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {foundingPerks.map((perk) => (
                <li key={perk.title} className="rounded-2xl bg-white border border-[#e8e0d4] p-5">
                  <span className="w-8 h-8 rounded-full bg-[#bf5a38] flex items-center justify-center mb-3" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 16 16">
                      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <p className="font-semibold text-[#3d3530] mb-1.5">{perk.title}</p>
                  <p className="text-sm text-[#1a1410]/65 leading-relaxed">{perk.body}</p>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-8">
              <Link href="/pilot" data-track="founding_shop_click" data-track-label="founding" className={primaryBtn}>
                Become a founding shop
              </Link>
              <p className="text-sm text-[#1a1410]/65">
                Free for 28 days, no card needed. Then it&rsquo;s $19 a month per location.
              </p>
            </div>
          </div>
        </section>

        {/* ── Walkthrough ─────────────────────────────── */}
        <section id="walkthrough" className="mx-auto max-w-[880px] px-5 py-10 sm:py-14">
          <p className={`${eyebrow} mb-4`}>See it at the counter</p>
          <h2 className={`${h2} mb-8`}>From the barista&rsquo;s screen to the customer&rsquo;s phone.</h2>
          <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 md:gap-12 items-center">
            <div className="mx-auto w-full max-w-[300px] rounded-[28px] bg-[#bf5a38] p-2.5 shadow-[0_14px_34px_rgba(80,30,15,0.25)]">
              <WalkthroughVideo
                src={WALKTHROUGH_VIDEO}
                poster={WALKTHROUGH_POSTER}
                label="A barista adds a stamp by typing the last 4 digits of a customer's number, then the customer's card fills up on their phone."
              />
            </div>
            <div>
              <ol className="flex flex-col gap-4">
                {walkthroughSteps.map((t, i) => (
                  <li key={t} className="flex gap-3 items-start">
                    <span className="w-7 h-7 flex-shrink-0 rounded-full flex items-center justify-center text-xs font-bold text-white bg-[#bf5a38]">
                      {i + 1}
                    </span>
                    <span className="text-base text-[#3d3530] leading-relaxed pt-0.5">{t}</span>
                  </li>
                ))}
              </ol>
              <a
                href={SAMPLE_CARD}
                target="_blank"
                rel="noopener noreferrer"
                className={`${secondaryBtn} mt-7`}
                data-track="sample_card_click"
                data-track-label="walkthrough"
              >
                Try the sample card yourself
              </a>
            </div>
          </div>
        </section>

        {/* ── How it works ────────────────────────────── */}
        <section className="mx-auto max-w-[880px] px-5 pb-10 sm:pb-14">
          <h2 className="text-sm font-bold text-[#3d3530] mb-8 uppercase tracking-[0.08em]">
            How it works at the counter
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2">
                <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white bg-[#bf5a38]">
                  {i + 1}
                </span>
                <span className="font-semibold text-[#3d3530]">{s.title}</span>
                <span className="text-sm text-[#1a1410]/65 leading-relaxed">{s.body}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Programs ────────────────────────────────── */}
        <section id="programs" className="py-10 sm:py-14 bg-[#ede8df]">
          <div className="mx-auto max-w-[880px] px-5">
            <p className={`${eyebrow} mb-4`}>The cards</p>
            <h2 className={`${h2} mb-2`}>Built for shops like yours.</h2>
            <p className="text-sm text-[#1a1410]/65 mb-8">
              Open any card on your phone and try it.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {programs.map((p) => (
                <ProgramCard key={p.shop} p={p} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Quote ───────────────────────────────────── */}
        <section className="mx-auto max-w-[880px] px-5 py-10 sm:py-14">
          <figure className="max-w-[680px]">
            <svg width="36" height="28" viewBox="0 0 36 28" aria-hidden="true" className="mb-4">
              <path d="M0 28V16C0 7 5 1.5 14 0l1.5 4C10 5.6 7.5 9 7.5 13H14v15H0zm20 0V16c0-9 5-14.5 14-16l1.5 4C30 5.6 27.5 9 27.5 13H34v15H20z" fill="#bf5a38" />
            </svg>
            <blockquote className="text-2xl sm:text-[28px] font-semibold text-[#3d3530] leading-snug">
              For years I wished someone would find a way to bring all the small
              local shops together. Then John showed up.
            </blockquote>
            <figcaption className="mt-4 text-sm text-[#1a1410]/65">
              Audrie Blomquist, Odd&rsquo;s Cafe, West Asheville
            </figcaption>
          </figure>
        </section>

        {/* ── Straight answers ────────────────────────── */}
        <section className="mx-auto max-w-[880px] px-5 pb-10 sm:pb-14">
          <h2 className="text-sm font-bold text-[#3d3530] mb-6 uppercase tracking-[0.08em]">
            Straight answers
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {answers.map((x) => (
              <div key={x.q} className="rounded-2xl border border-[#e8e0d4] bg-white p-5">
                <dt className="font-semibold text-[#3d3530] mb-1.5">{x.q}</dt>
                <dd className="text-sm text-[#1a1410]/65 leading-relaxed">{x.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── CTA ─────────────────────────────────────── */}
        <section className="py-10 sm:py-14 bg-[#3d3530]">
          <div className="mx-auto max-w-[880px] px-5 flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between">
            <div>
              <p className="text-2xl font-semibold text-[#f5f0e8] leading-snug mb-2">
                Be one of our three founding shops.
              </p>
              <p className="text-sm text-[#f5f0e8]/60 max-w-[460px]">
                Bring your paper card and we&rsquo;ll build the digital copy,
                with your stamps moved over on day one.
              </p>
            </div>
            <Link href="/pilot" data-track="founding_shop_click" data-track-label="bottom" className={`${primaryBtn} flex-shrink-0`}>
              Become a founding shop
            </Link>
          </div>
        </section>

        {/* ── Related ─────────────────────────────────── */}
        <section className="mx-auto max-w-[880px] px-5 py-8">
          <p className="text-sm text-[#1a1410]/65">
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
