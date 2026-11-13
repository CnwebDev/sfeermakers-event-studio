import { Quote, Star } from "lucide-react";
import { SectionIntro } from "./Sections";

type VerifiedReview = { name?: string; text: string; rating?: number; source: string };
// No verifiable customer reviews were found at stephanwust.nl.
// Keep this section unpublished until genuine source-attributed reviews are supplied.
const reviews: VerifiedReview[] = [];

export function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionIntro eyebrow="Ervaringen" title="Een feestje om op terug te kijken" />
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <figure key={`${review.source}-${review.text}`} className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <Quote aria-hidden="true" className="h-7 w-7 text-violet" />
              {review.rating !== undefined && <div className="mt-4 flex gap-1 text-gold" aria-label={`${review.rating} van 5 sterren`}>{Array.from({ length: review.rating }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />)}</div>}
              <blockquote className="mt-4 leading-relaxed text-foreground">{review.text}</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-primary">{review.name}<a href={review.source} target="_blank" rel="noopener noreferrer" className="mt-2 block text-violet underline underline-offset-4">Bekijk de oorspronkelijke review</a></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}