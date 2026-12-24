import type { Program } from "@/lib/loyalty-programs";

const badgeStyles: Record<Program["badge"], string> = {
  Template: "text-[#3d3530] bg-[#ece8e2]",
  Live: "text-green-700 bg-green-50",
  "Pilot preview": "text-[#9a4628] bg-[#f6e3d9]",
  Demo: "text-[#2f5d73] bg-[#e1edf2]",
  Concept: "text-[#2f5d73] bg-[#e1edf2]",
};

export function ProgramCard({ p }: { p: Program }) {
  return (
    <article className="flex flex-col rounded-2xl border border-[#e8e0d4] bg-white overflow-hidden h-full">
      <a
        href={p.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center px-8 py-7"
        style={{ background: p.panel }}
        data-track="program_card_click"
        data-track-label={p.shop}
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
            data-track="program_card_click"
            data-track-label={p.shop}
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

