import { ArrowRight, HeartHandshake, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TentIcon } from "./brand-icons";
import hero from "@/assets/straatfeest-hero.jpg";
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
      className="relative isolate flex min-h-[570px] items-end overflow-hidden bg-night text-night-foreground sm:min-h-[720px] sm:items-center"
    >
      <img
        src={hero}
        alt="Gezellig straatfeest met een theatrale sfeeract, een kleine foodtruck op de achtergrond en vlaggetjes boven de straat"
        width={1536}
        height={1024}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[78%_center] lg:object-[62%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-hero-overlay sm:bg-hero-side" />
      <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-40 bg-gradient-to-t from-night to-transparent sm:block" />
      <PartyConfetti />

      <Bunting className="absolute -right-6 top-16 -z-10 hidden w-[42%] max-w-xl rotate-[4deg] md:block" />
      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-24 sm:px-6 sm:py-32">
        <div className="max-w-2xl animate-rise">
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span className="h-px w-8 bg-gold" /> De Sfeermakers Evenementen
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            De juiste sfeer voor
            <br />
            <span className="text-gold-shine">jouw evenement.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-night-foreground/85 sm:text-lg">
            Theatrale sfeeracts, verrassende ontmoetingen en entertainment dat bij jouw gasten
            past. Laat je inspireren en ontvang persoonlijk advies voor een voorstel op maat.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="gold"
              size="xl"
              asChild
              className="hero-primary-cta ring-2 ring-gold-soft/60 ring-offset-4 ring-offset-night"
            >
              <Link to="/acts">
                Ontdek onze sfeeracts <ArrowRight />
              </Link>
            </Button>
            <Button variant="glass" size="xl" onClick={onCta}>
              Vraag persoonlijk advies <ArrowRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroBenefits() {
  return (
    <section aria-label="Onze aanpak" className="border-b border-border bg-background py-6 sm:py-8">
      <ul className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:px-6">
        {TRUST.map(({ icon: I, label }) => (
          <li key={label} className="flex items-center gap-3 text-sm font-semibold text-primary">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-night text-gold">
              <I className="h-5 w-5" />
            </span>
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
