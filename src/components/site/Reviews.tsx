import { verifiedReviews } from "@/content/publication";
import { Quote, Star } from "lucide-react";
import { SectionIntro } from "./Sections";

type Review = { name: string; event: string; text: string; rating: number };

// Voorbeeldreviews ter illustratie van de sectie; vervangen door echte
// klantreviews zodra de klant ze aanlevert.
export const archivedExampleReviews: Review[] = [
  {
    name: "Sanne",
    event: "Straatfeest",
    text: "Ons straatfeest was door de tent, tafels en verlichting in één keer helemaal af. Alles was netjes geregeld en de sfeer was top.",
    rating: 5,
  },
  {
    name: "Mark",
    event: "Kinderfeestje",
    text: "Het springkussen en de clown waren het hoogtepunt van de verjaardag van onze dochter. Vriendelijk geholpen en alles op tijd.",
    rating: 5,
  },
  {
    name: "Familie De Vries",
    event: "Tuinfeest",
    text: "Voor ons tuinfeest hadden we lichtsnoeren, statafels en een foodtruck geregeld. Het voelde meteen gezellig en vertrouwd.",
    rating: 5,
  },
  {
    name: "Jeroen",
    event: "Personeelsborrel",
    text: "Kleine borrel voor ons team, groot in sfeer. Snel contact, duidelijke afspraken en een feestelijke aankleding.",
    rating: 5,
  },
];

export function Reviews() {
  const reviews = verifiedReviews.filter(
    (r) => r.publicationApproved && r.sourceUrl.startsWith("https://"),
  );
  if (!reviews.length) return null;
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionIntro
          eyebrow="Ervaringen"
          title="Wat bezoekers en opdrachtgevers ervaren"
          intro="Controleerbare ervaringen, met vermelding van de bron en de beoordeelde organisatie."
        />
        <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {reviews.slice(0, 3).map((review) => (
            <figure
              key={`${review.name}-${review.event}`}
              className="flex min-w-[17rem] snap-start flex-col rounded-3xl border border-border bg-card p-6 shadow-sm sm:min-w-0"
            >
              <Quote aria-hidden="true" className="h-7 w-7 text-violet" />
              <div
                className="mt-4 flex gap-1 text-gold"
                aria-label={`${review.rating} van 5 sterren`}
              >
                {Array.from({ length: review.rating }, (_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-foreground">
                {review.text}
              </blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-semibold text-primary">{review.name}</span>
                <span className="block text-muted-foreground">{review.event}</span>
                <a
                  href={review.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-violet underline"
                >
                  Bekijk de bron
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
