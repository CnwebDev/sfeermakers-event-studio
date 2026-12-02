import type { CSSProperties } from "react";

/** Deterministic pseudo-random in [0,1) so server and client markup match. */
function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Scattered layout for the big celebration: every sheet gets its own spot, size, spin and fall. */
function burstStyle(i: number, count: number): CSSProperties {
  const a = rand(i + 1);
  const b = rand(i + 1 + count);
  const c = rand(i + 1 + count * 2);
  const d = rand(i + 1 + count * 3);
  const e = rand(i + 1 + count * 4);
  const style: Record<string, string | number> = {
    left: `${(a * 104 - 2).toFixed(2)}%`,
    top: `${(-6 + b * 44).toFixed(2)}%`,
    width: `${(6 + c * 7).toFixed(1)}px`,
    height: `${(5 + d * 7).toFixed(1)}px`,
    animationDelay: `${Math.round(e * 600)}ms`,
    animationDuration: `${1500 + Math.round(a * 1300)}ms`,
    "--fall": `${(70 + b * 34).toFixed(1)}vh`,
    "--drift": `${((c - 0.5) * 26).toFixed(1)}vw`,
    "--spin": `${(180 + d * 520).toFixed(0)}deg`,
  };
  return style as CSSProperties;
}

/** Small, bounded CSS-only decoration; never intercepts input. */
export function PartyConfetti({ burst = false, big = false }: { burst?: boolean; big?: boolean }) {
  const count = burst ? (big ? 150 : 12) : 18;
  const scattered = burst && big;
  return (
    <div
      aria-hidden="true"
      className={`party-confetti pointer-events-none absolute inset-0 overflow-hidden ${
        burst ? "party-confetti-burst" : "party-confetti-ambient"
      } ${big ? "party-confetti-big" : ""}`}
    >
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={scattered ? burstStyle(i, count) : undefined} />
      ))}
    </div>
  );
}
