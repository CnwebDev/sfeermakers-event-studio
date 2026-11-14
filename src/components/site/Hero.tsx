import { ArrowRight, HeartHandshake, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TentIcon } from "./brand-icons";
import hero from "@/assets/hero.jpg";
import { Bunting } from "./Decorations";
import { PartyConfetti } from "./PartyConfetti";

const TRUST = [
  { icon: TentIcon, label: "Alles voor jouw evenement" },
  { icon: HeartHandshake, label: "Persoonlijk en op maat" },
  { icon: MapPin, label: "Zwolle en omgeving" },
];

export function Hero({ onCta }: { onCta: () => void }) {
  return (
    <section id="top" className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-night text-night-foreground sm:min-h-[100svh] sm:items-center">
      <img src={hero} alt="Gezellig buurtfeest met vlaggetjes, picknicktafels en een foodtruck" width={1920} height={1280} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]" />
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
            Jouw evenement in Zwolle.
            <br />
            <span className="text-gold-shine">Onze magie.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-night-foreground/85 sm:text-lg">
            Evenementen en feestverhuur in Zwolle en omgeving. Van een gezellig buurtfeest of kinderfeestje tot een kleinschalig bedrijfsfeest: wij zorgen voor de juiste sfeer en leuke aankleding.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button variant="gold" size="xl" onClick={onCta} className="hero-primary-cta ring-2 ring-gold-soft/60 ring-offset-4 ring-offset-night">
              Stel jouw evenement samen <ArrowRight />
            </Button>
            <Button variant="glass" size="xl" asChild>
              <a href="#diensten">Ontdek onze mogelijkheden</a>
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
