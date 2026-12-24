import type { Metadata } from "next";
import { linkPreview } from "@/lib/link-preview";
import Link from "next/link";
import { PilotForm } from "@/components/PilotForm";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Start a Brew Loyalty free trial | Peachy Kean DevOps",
  description:
    "Put your paper punch card on your customers' phones. Tell us about your shop to start a 28-day free trial.",
  ...linkPreview({
    title: "Start a Brew Loyalty free trial",
    description:
      "Your paper punch card, on your customers' phones. No app to download. Free for 28 days, then $19 a month.",
    path: "/pilot",
    image: "loyalty",
  }),
};

const points = [
  "We copy your paper punch card, with your logo, colors and reward.",
  "Customers scan a QR code at the counter. No app to download.",
  "Staff add stamps from any phone or tablet you already have.",
];

export default function PilotPage() {
  return (
    <>
      <SiteNav maxWidth={680} contactSubject="Brew Loyalty free trial" />
      <main className="mx-auto max-w-[680px] px-5 pt-8 pb-12 sm:pt-10 sm:pb-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#bf5a38] mb-4">
          Brew Loyalty free trial
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#3d3530] leading-[1.15] tracking-tight mb-4">
          Put your punch card on your customers&rsquo; phones.
        </h1>
        <p className="text-base sm:text-lg text-[#1a1410] opacity-65 leading-relaxed mb-6">
          Try it free for 28 days, no card needed. After that, Brew Loyalty
          is $19 a month per location.
        </p>
        <ul className="flex flex-col gap-2.5 mb-8">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-sm text-[#3d3530] leading-relaxed">
              <span className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#bf5a38" }} />
              {p}
            </li>
          ))}
        </ul>

        <div className="rounded-2xl border border-[#e8e0d4] bg-[#ede8df] p-5 sm:p-7">
          <PilotForm />
        </div>

        <p className="mt-8 text-sm text-[#1a1410] opacity-65">
          Want to see it first?{" "}
          <Link href="/loyalty" className="font-semibold text-[#3d3530] underline underline-offset-4 hover:text-[#bf5a38]">
            Try the sample cards
          </Link>
          .
        </p>
      </main>
      <SiteFooter maxWidth={680} />
    </>
  );
}
