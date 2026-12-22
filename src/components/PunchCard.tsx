/** The Brew Loyalty punch-card motif: a sample card with some stamps filled. */
export function PunchCard({
  title = "Brew Loyalty",
  reward = "Buy 9, get the 10th free",
  filled = 6,
  total = 10,
}: {
  title?: string;
  reward?: string;
  filled?: number;
  total?: number;
}) {
  return (
    <div className="relative rounded-3xl p-6 sm:p-8" style={{ background: "#bf5a38" }}>
      <span className="absolute top-3 right-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">
        Sample card
      </span>
      <div className="rounded-2xl bg-[#f5f0e8] px-5 py-6 sm:px-7 sm:py-7 shadow-[0_14px_34px_rgba(80,30,15,0.35)] -rotate-[1.5deg]">
        <div className="flex flex-col items-center text-center">
          <svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true">
            <rect x="2" y="9" width="22" height="19" rx="5" fill="#bf5a38" />
            <path d="M24 13h2.5a4.5 4.5 0 0 1 0 9H24" fill="none" stroke="#bf5a38" strokeWidth="3" />
            <path d="M8 2v4M13 2v4M18 2v4" stroke="#bf5a38" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <p className="mt-2 text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#3d3530]">
            {title}
          </p>
          <p className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#bf5a38]">
            {reward}
          </p>
        </div>
        <ol className="mt-5 grid grid-cols-5 gap-2.5 sm:gap-3 justify-items-center" aria-label={`${filled} of ${total} stamps`}>
          {Array.from({ length: total }, (_, i) => {
            const n = i + 1;
            if (n === total) {
              return (
                <li key={n} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-[2.5px] border-[#bf5a38] flex items-center justify-center text-[9px] font-bold text-[#bf5a38]">
                  FREE
                </li>
              );
            }
            const on = n <= filled;
            return (
              <li
                key={n}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center"
                style={{ background: on ? "#bf5a38" : "#ded2c4" }}
              >
                {on && (
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="#f5f0e8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
