import { useCallback, useEffect, useState } from "react";
import { PartyConfetti } from "./PartyConfetti";

/** Tijd dat de grote confetti-inworp in beeld blijft: langste vertraging + langste val. */
const BURST_MS = 3500;

/**
 * Deelt de confetti-inworp van "Kies je sfeer" met elke plek die hem nodig heeft.
 * Tellende burst zorgt dat een herhaalde actie opnieuw speelt.
 */
export function useConfettiBurst() {
  const [burst, setBurst] = useState(0);
  const fire = useCallback(() => setBurst((n) => n + 1), []);

  useEffect(() => {
    if (!burst) return;
    const t = window.setTimeout(() => setBurst(0), BURST_MS);
    return () => window.clearTimeout(t);
  }, [burst]);

  return { burst, fire };
}

/** Vaste, niet-interactieve laag bovenop de pagina; verdwijnt vanzelf. */
export function ConfettiBurstLayer({ burst }: { burst: number }) {
  if (!burst) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      <PartyConfetti key={burst} burst big />
    </div>
  );
}
