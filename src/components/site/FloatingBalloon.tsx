import { useEffect, useState } from "react";
import { PartyConfetti } from "./PartyConfetti";

/** Time the big celebration stays on screen: longest delay + longest fall. */
const BURST_MS = 3500;

/** Zwevende ballon-CTA rechtsonder; opent het aanvraagformulier met confetti. */
export function FloatingBalloon({ onOpen, hidden = false }: { onOpen: () => void; hidden?: boolean }) {
  const [burst, setBurst] = useState(0);
  useEffect(() => {
    if (!burst) return;
    const t = window.setTimeout(() => setBurst(0), BURST_MS);
    return () => window.clearTimeout(t);
  }, [burst]);

  return (
    <>
      {burst > 0 && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
          <PartyConfetti key={burst} burst big />
        </div>
      )}
      {!hidden && (
        <button
          type="button"
          onClick={() => {
            setBurst((n) => n + 1);
            onOpen();
          }}
          className="floating-balloon group fixed bottom-4 right-3 z-50 flex flex-col items-center rounded-full focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
          aria-label="Kies je sfeer: open het aanvraagformulier"
        >
          <span className="relative grid h-[5.5rem] w-[4.75rem] place-items-center rounded-[50%_50%_48%_48%/55%_55%_45%_45%] bg-gradient-to-br from-violet to-primary px-2 text-center text-[0.8rem] font-extrabold leading-tight text-white shadow-card ring-2 ring-gold/70 transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-[5.25rem] sm:text-sm">
            <span aria-hidden="true" className="absolute left-3 top-3 h-4 w-2 rotate-[25deg] rounded-full bg-white/35" />
            Kies je sfeer
            <span aria-hidden="true" className="absolute -bottom-1.5 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[6px] border-t-[8px] border-x-transparent border-t-primary" />
          </span>
          <svg aria-hidden="true" width="14" height="26" viewBox="0 0 14 26" className="text-gold">
            <path d="M7 0c-5 6 5 9 0 14s5 8 0 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </>
  );
}
