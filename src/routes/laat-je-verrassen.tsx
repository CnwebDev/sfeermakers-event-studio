import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lightbulb, MessagesSquare, Sparkles, WandSparkles } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer, IconBadge } from "@/components/site/Sections";
import { Confetti, MiniBunting } from "@/components/site/Decorations";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
import theatricalSurprise from "@/assets/theatrical-surprise.jpg";

export const Route = createFileRoute("/laat-je-verrassen")({
  staticData: { sitemap: siteIndexable },
  head: () =>
    pageHead(
      "/laat-je-verrassen",
      "Laat je verrassen | Entertainment op maat | De Sfeermakers",
      "Nog geen vast plan? Ontdek samen met De Sfeermakers welk entertainment bij jouw feest past. Persoonlijk, verrassend en afgestemd op jouw gasten.",
    ),
  component: LaatJeVerrassen,
});

const requestLink = (
  <>
    Ja, verras me maar <ArrowRight />
  </>
);

const steps = [
  {
    icon: MessagesSquare,
    title: "Vertel jouw verhaal",
    text: "Wat gaan jullie vieren, wie komen er en welke sfeer heb je voor ogen? Een losse gedachte is genoeg om te beginnen.",
  },
  {
    icon: Lightbulb,
    title: "Wij denken met je mee",
    text: "We kijken verder dan een losse act en verkennen samen welke ontmoeting, interactie of verrassing bij jullie past.",
  },
  {
    icon: WandSparkles,
    title: "Ontdek wat er mogelijk is",
    text: "Je ontvangt een voorstel op maat. Zo wordt het entertainment geen standaardonderdeel, maar iets dat past bij jullie feest.",
  },
];

function LaatJeVerrassen() {
  return (
    <>
      <Header solid />
      <main>
        <section className="relative isolate overflow-hidden bg-night pb-20 pt-32 text-night-foreground sm:pb-28 sm:pt-40">
          <img
            src={theatricalSurprise}
            width={1536}
            height={1024}
            fetchPriority="high"
            alt="Sfeerimpressie van een feest achter geopende theatergordijnen in warm licht"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[58%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-hero-side" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night/70 via-transparent to-night/20" />
          <Confetti className="absolute right-8 top-28 -z-10 w-28 opacity-80 sm:right-16 sm:w-36" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="eyebrow text-gold">Geen standaardpakket, wel jullie eigen feest</p>
            <h1 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[1.05] sm:text-7xl">
              Laat je <span className="text-gold-shine">verrassen.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-night-foreground/90 sm:text-xl">
              Je hoeft nog niet precies te weten wat je zoekt. Vertel ons waar je van droomt en
              ontdek samen met ons welke sfeeracts en welk entertainment bij jouw feest passen.
            </p>
            <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Button variant="gold" size="xl" asChild>
                <Link to="/" hash="aanvraag" search={{ request: "event", choice: "surprise" }}>
                  {requestLink}
                </Link>
              </Button>
              <Button variant="glass" size="xl" asChild>
                <Link to="/acts">Laat je eerst inspireren</Link>
              </Button>
            </div>
            <p className="mt-5 text-sm text-night-foreground/70">
              Vertel wat je al weet. De rest ontdekken we samen.
            </p>
          </div>
        </section>

        <section className="bg-cream py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-20">
            <div>
              <MiniBunting className="mx-0" />
              <p className="eyebrow mt-4 text-violet">Persoonlijk vanaf het eerste idee</p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-primary sm:text-5xl">
                Ieder feest is anders. Zo pakken wij dat ook aan.
              </h2>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Misschien heb je alleen een datum en een gezelschap. Of een gevoel dat je wilt
                creëren, maar nog geen idee hoe. Juist dan gaan we graag met je in gesprek.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                We luisteren naar jouw wensen, stellen vragen en brengen mogelijkheden in die je
                misschien nog niet had overwogen. Niet zoeken naar een pakket dat er het dichtstbij
                komt, maar samen ontdekken wat écht past.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-b from-cream to-background py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-violet">Samen van idee naar sfeer</p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-primary sm:text-5xl">
                Jij kent je gasten. Wij brengen de mogelijkheden in.
              </h2>
            </div>
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className="relative border-t-2 border-gold pt-7">
                  <div className="flex items-center justify-between">
                    <IconBadge icon={step.icon} size="lg" />
                    <span aria-hidden="true" className="font-display text-5xl font-extrabold text-accent">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-primary">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-background px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-night px-6 py-14 text-center text-night-foreground shadow-soft sm:px-12 sm:py-20">
            <Sparkles aria-hidden="true" className="mx-auto h-10 w-10 text-gold" />
            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
              Benieuwd wat er bij jullie feest past?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-night-foreground/80">
              Kies voor een verrassend voorstel en vertel ons over je gelegenheid. We gaan samen op
              ontdekking.
            </p>
            <Button variant="gold" size="xl" className="mt-8" asChild>
              <Link to="/" hash="aanvraag" search={{ request: "event", choice: "surprise" }}>
                {requestLink}
              </Link>
            </Button>
            <p className="mt-6 text-sm text-night-foreground/70">
              Liever eerst voorbeelden bekijken?{" "}
              <Link to="/acts" className="font-semibold text-gold underline underline-offset-4">
                Ontdek onze sfeeracts
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
