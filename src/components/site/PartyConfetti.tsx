/** Small, bounded CSS-only decoration; never intercepts input. */
export function PartyConfetti({ burst = false }: { burst?: boolean }) {
  return (
    <div aria-hidden="true" className={`party-confetti pointer-events-none absolute inset-0 overflow-hidden ${burst ? "party-confetti-burst" : "party-confetti-ambient"}`}>
      {Array.from({ length: burst ? 12 : 10 }, (_, i) => <i key={i} />)}
    </div>
  );
}