import type { Metadata } from "next";
import { linkPreview } from "@/lib/link-preview";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { CASE_STUDIES } from "@/lib/case-studies";
import { CaseStudyCard } from "@/components/CaseStudyCard";

export const metadata: Metadata = {
  title: "Selected Work — Peachy Kean DevOps",
  description:
    "Six case studies in CRM automation, customer analytics, scheduling software, and digital loyalty — built for independent businesses in WNC.",
  ...linkPreview({
    title: "Selected work by Peachy Kean DevOps",
    description:
      "Case studies in CRM automation, customer analytics, scheduling software and digital loyalty for independent businesses in WNC.",
    path: "/work",
    image: "home",
  }),
};

export default function WorkPage() {
  return (
    <>
      <SiteNav maxWidth={680} />

      <main>
        {/* ── Hero ────────────────────────────────────── */}
        <section className="mx-auto max-w-[680px] px-5 pt-10 pb-8 sm:pt-14 sm:pb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#bf5a38] mb-5">
            Selected Work
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#3d3530] leading-[1.1] tracking-tight mb-6">
            Small firms, real problems, fast builds. We love this work, we
            create real value, and every client we&rsquo;ve worked with will
            take your call.
          </h1>
        </section>

        {/* ── Case Studies ────────────────────────────── */}
        <section className="pb-12 sm:pb-16">
          <div className="mx-auto max-w-[680px] px-5 space-y-6">
            {CASE_STUDIES.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter maxWidth={680} />
    </>
  );
}
