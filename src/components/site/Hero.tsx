import { ArrowRight, HeartHandshake, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TentIcon } from "./brand-icons";
import hero from "@/assets/acts/entertainment-hero.webp.asset.json";
import mobileHero from "@/assets/acts/steltenlakei-0.webp.asset.json";
import { Link } from "@tanstack/react-router";
import { Bunting } from "./Decorations";
import { PartyConfetti } from "./PartyConfetti";

const TRUST = [
  { icon: TentIcon, label: "Sfeeracts voor jong en oud" },
  { icon: HeartHandshake, label: "Persoonlijk en op maat" },
  { icon: MapPin, label: "Vanuit Zwolle, door heel Nederland" },
];

export function Hero({ onCta }: { onCta: () => void }) {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-night text-night-foreground sm:min-h-[720px] sm:items-center"
    >
      <picture className="absolute inset-0 -z-20">
        <source media="(max-width: 639px)" srcSet={mobileHero.url} />
        <img
          src={hero.url}
          alt="Echte sfeeracts van Stephan Wüst: butler, allesverkoper, steltenclown en magiër"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </picture>
      <div className="absolute inset-0 -z-10 bg-hero-overlay sm:bg-hero-side" />
      <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-40 bg-gradient-to-t from-night to-transparent sm:block" />
      <PartyConfetti />

      <Bunting className="absolute -right-6 top-16 -z-10 hidden w-[42%] max-w-xl rotate-[4deg] md:block" />
      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-28 sm:px-6 sm:py-32">
        <div className="max-w-2xl animate-rise">
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span className="h-px w-8 bg-gold" /> De Sfeermakers Evenementen
          </p>
          <h1 className="mt-4 text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            Sfeeracts door heel Nederland.
            <br />
            <span className="text-gold-shine">Onze magie.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-night-foreground/85 sm:text-lg">
            Bijzondere acts, straattheater en persoonlijk entertainment voor feesten, bedrijven en
            evenementen. Voor jong en oud. Vanuit ons hoofdkantoor in Zwolle brengen we de juiste
            sfeer naar heel Nederland.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="gold"
              size="xl"
              asChild
              className="hero-primary-cta ring-2 ring-gold-soft/60 ring-offset-4 ring-offset-night"
            >
              <Link to="/acts">
                Ontdek onze acts <ArrowRight />
              </Link>
            </Button>
            <Button variant="glass" size="xl" onClick={onCta}>
              Vraag entertainment aan <ArrowRight />
            </Button>
          </div>
          <ul className="mt-8 grid gap-3 text-sm text-night-foreground/90 sm:flex sm:flex-wrap sm:gap-6">
            {TRUST.map(({ icon: I, label }) => (
              <li key={label} className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                  <I className="h-4 w-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
