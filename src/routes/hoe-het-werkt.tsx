import { useState } from "react";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, ClipboardList, MessagesSquare, PartyPopper } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer, IconBadge } from "@/components/site/Sections";
import { ContentHero } from "@/components/site/ContentPages";
import { RequestModal, type RequestPreset } from "@/components/site/RequestModal";
import { Confetti } from "@/components/site/Decorations";
import { Button } from "@/components/ui/button";
import gardenLights from "@/assets/garden-lights.jpg";
import theatricalWelcome from "@/assets/theatrical-welcome.jpg";

export const Route = createFileRoute("/hoe-het-werkt")({
  staticData: { sitemap: siteIndexable },
  head: () =>
    pageHead(
      "/hoe-het-werkt",
      "Zo vraag je entertainment aan | De Sfeermakers",
      "Kies een act, geef datum en plaats door en bespreek jouw entertainmentwensen. Vanuit Zwolle denkt Sfeermaker mee voor evenementen door heel Nederland.",
    ),
  component: HoeHetWerkt,
});

const steps = [
  {
    icon: Compass,
    title: "Ontdek de mogelijkheden",
    text: "Bekijk straattheater, thema-acts, ontvangstacts en andere sfeermogelijkheden. Kies een voorbeeld, laat ons meedenken of kies voor een verrassend voorstel op maat.",
  },
  {
    icon: ClipboardList,
    title: "Doe een aanvraag",
    text: "Vertel welke sfeer je zoekt en geef het type evenement, de datum, plaats en je contactgegevens door. Je kunt kort een act aanvragen of jouw wensen in vijf stappen toelichten.",
  },
  {
    icon: MessagesSquare,
    title: "Bespreek de mogelijkheden",
    text: "Sfeermakers neemt contact op om jouw wensen verder af te stemmen. Samen bespreken we wat bij jouw feest past.",
  },
  {
    icon: PartyPopper,
    title: "Geniet van je feest",
    text: "Tijd om samen te genieten. Van een kinderfeest tot een buurtborrel: alles draait om gezelligheid en de juiste sfeer.",
  },
];

function HoeHetWerkt() {
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestPreset, setRequestPreset] = useState<RequestPreset>({
    events: [],
    services: [],
    notes: "",
    nonce: 0,
    request: "event",
    choice: "",
  });

  const openRequest = () => {
    setRequestPreset((current) => ({ ...current, nonce: current.nonce + 1 }));
    setRequestOpen(true);
  };

  return (
    <>
      <Header solid />
      <main>
        <ContentHero
          title="Hoe het werkt"
          intro="Je hebt een idee, wij denken met je mee. In vier heldere stappen naar entertainment dat past bij jouw gasten en gelegenheid."
          image={theatricalWelcome}
          alt="Sfeerimpressie van een acteur die gasten persoonlijk verwelkomt bij een feest"
          eyebrow="Van jouw idee naar de juiste sfeer"
          requestLabel="Start jouw aanvraag"
          onRequest={openRequest}
        />
        <section className="bg-cream py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ol className="grid gap-6 md:grid-cols-2">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="relative rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <IconBadge icon={s.icon} size="lg" />
                    <span
                      aria-hidden="true"
                      className="font-display text-5xl font-extrabold text-accent"
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <h2 className="mt-6 text-2xl font-bold text-primary">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                  {i === 0 && (
                    <Button variant="link" className="mt-4 h-auto p-0 text-violet" asChild>
                      <Link to="/acts">
                        Bekijk de sfeeracts <ArrowRight />
                      </Link>
                    </Button>
                  )}
                  {i === 1 && (
                    <Button variant="link" className="mt-4 h-auto p-0 text-violet" onClick={openRequest}>
                      Stel je aanvraag samen <ArrowRight />
                    </Button>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="relative isolate overflow-hidden bg-night py-16 text-night-foreground sm:py-24">
          <img
            src={gardenLights}
            width={1024}
            height={1024}
            loading="lazy"
            alt="Vrienden aan tafel tijdens een gezellig tuinfeest met lichtsnoeren"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-night/80" />
          <Confetti className="absolute right-8 top-8 hidden w-28 sm:block" />
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Wat gaan we vieren?</h2>
            <p className="mt-4 text-lg text-night-foreground/85">
              Vertel ons jouw plannen. Klein of groot, we maken er samen iets gezelligs van.
            </p>
            <Button variant="gold" size="xl" className="mt-8" onClick={openRequest}>
              Stel jouw entertainment samen <ArrowRight />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <RequestModal open={requestOpen} onOpenChange={setRequestOpen} preset={requestPreset} />
    </>
  );
}
