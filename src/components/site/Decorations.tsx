const PALETTE = ["var(--gold)", "var(--fest-orange)", "var(--blush)", "var(--fest-teal)", "var(--fest-lime)", "var(--violet)"];

/** Bunting: string with triangle flags along a gentle curve. Purely decorative. */
export function Bunting({ className = "", flags = 9, sag = 34 }: { className?: string; flags?: number; sag?: number }) {
  const w = 600;
  const pt = (t: number) => ({ x: t * w, y: 8 + 4 * sag * t * (1 - t) });
  const items = Array.from({ length: flags }, (_, i) => {
    const t0 = (i + 0.15) / flags, t1 = (i + 0.85) / flags;
    const a = pt(t0), b = pt(t1), m = pt((t0 + t1) / 2);
    return { d: `M${a.x} ${a.y} L${b.x} ${b.y} L${m.x} ${m.y + 38} Z`, fill: PALETTE[i % PALETTE.length] };
  });
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${w} ${sag + 60}`} className={`pointer-events-none select-none ${className}`} fill="none">
      <path d={`M0 8 Q${w / 2} ${8 + 2 * sag} ${w} 8`} stroke="var(--fest-string)" strokeWidth="2" />
      {items.map((f, i) => (
        <path key={i} d={f.d} fill={f.fill} stroke="var(--fest-string)" strokeOpacity=".15" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

function Balloon({ x, y, color, s = 1 }: { x: number; y: number; color: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 62 C-6 90 8 110 -2 140" stroke="var(--fest-string)" strokeOpacity=".55" strokeWidth="1.4" fill="none" />
      <ellipse cx="0" cy="30" rx="26" ry="32" fill={color} />
      <path d="M-5 62 L5 62 L0 56 Z" fill={color} />
      <ellipse cx="-9" cy="18" rx="6" ry="10" fill="white" opacity=".35" transform="rotate(-20 -9 18)" />
    </g>
  );
}

/** Group of balloons with strings; count 1, 2 or 3. */
export function Balloons({ className = "", count = 3 }: { className?: string; count?: 1 | 2 | 3 }) {
  const sets = {
    1: [{ x: 40, y: 10, color: "var(--blush)" }],
    2: [{ x: 34, y: 20, color: "var(--fest-teal)" }, { x: 82, y: 4, color: "var(--gold)", s: 0.9 }],
    3: [{ x: 34, y: 26, color: "var(--fest-orange)" }, { x: 84, y: 4, color: "var(--violet)" }, { x: 122, y: 40, color: "var(--gold)", s: 0.85 }],
  }[count];
  return (
    <svg aria-hidden="true" viewBox="0 0 160 200" className={`pointer-events-none select-none animate-float ${className}`}>
      {sets.map((b, i) => <Balloon key={i} {...b} />)}
    </svg>
  );
}

/** A few scattered confetti pieces. */
export function Confetti({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 80" className={`pointer-events-none select-none ${className}`}>
      <rect x="8" y="12" width="10" height="4" rx="2" fill="var(--fest-teal)" transform="rotate(-25 13 14)" />
      <circle cx="44" cy="8" r="3.5" fill="var(--blush)" />
      <path d="M70 30 l4 -10 l4 10 l-4 3 Z" fill="var(--gold)" />
      <rect x="96" y="18" width="10" height="4" rx="2" fill="var(--fest-orange)" transform="rotate(30 101 20)" />
      <circle cx="24" cy="54" r="3" fill="var(--fest-lime)" />
      <path d="M56 60 q6 -8 12 0 t12 0" stroke="var(--violet)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="104" cy="64" r="3" fill="var(--gold)" />
    </svg>
  );
}

/** Small row of flags to sit above a section title. */
export function MiniBunting({ className = "" }: { className?: string }) {
  return <Bunting className={`mx-auto h-6 w-36 ${className}`} flags={6} sag={8} />;
}
