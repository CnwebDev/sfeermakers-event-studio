import { serviceLinks } from "@/content/local-services";
import { actCategories } from "@/content/acts";
import { siteConfig } from "@/lib/site-config";
import {
  ArrowRight,
  ArrowUpRight,
  Lightbulb,
  MessagesSquare,
  PartyPopper,
  Mail,
  Phone,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CATEGORIES, FEATURES, type Icon } from "./data";
import logo from "@/assets/logo-sfeermakers.png";
import streetParty from "@/assets/street-party.jpg";
import kidsParty from "@/assets/kids-party.jpg";
import foodtruck from "@/assets/foodtruck.jpg";
import braderie from "@/assets/braderie.jpg";
import gardenLights from "@/assets/garden-lights.jpg";
import corporate from "@/assets/corporate.jpg";
import familyTent from "@/assets/family-tent.jpg";
import festival from "@/assets/festival.jpg";
import theatricalSurprise from "@/assets/theatrical-surprise.jpg";
import { Balloons, Bunting, Confetti, MiniBunting } from "./Decorations";

export function SectionIntro({
  eyebrow,
  title,
  intro,
  dark,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <MiniBunting className="mb-3" />
      <p className={`eyebrow ${dark ? "text-gold" : "text-violet"}`}>{eyebrow}</p>
      <h2
        className={`mt-3 text-3xl font-extrabold leading-tight sm:text-5xl ${dark ? "text-night-foreground" : "text-primary"}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-night-foreground/75" : "text-muted-foreground"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function IconBadge({
  icon: I,
  tone = "gold",
  size = "md",
}: {
  icon: Icon;
  tone?: "gold" | "plum";
  size?: "md" | "lg";
}) {
  const s =
    size === "lg" ? "h-14 w-14 [&_svg]:h-7 [&_svg]:w-7" : "h-11 w-11 [&_svg]:h-5 [&_svg]:w-5";
  const t = tone === "gold" ? "bg-night text-gold ring-1 ring-gold/40" : "bg-accent text-primary";
  return (
    <span className={`grid shrink-0 place-items-center rounded-full ${s} ${t}`}>
      <I />
    </span>
  );
}

export function ServiceCard({
  c,
  onSelect,
}: {
  c: (typeof CATEGORIES)[number];
  onSelect?: () => void;
}) {
  const content = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={c.image}
          alt={c.imageAlt ?? c.title}
          loading="lazy"
          width={1024}
          height={768}
          className={`h-full w-full ${c.imageFit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-700 motion-safe:group-hover:scale-105`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/60 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <IconBadge icon={c.icon} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold text-primary">{c.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
        <p className="mt-3 min-h-4 text-xs text-muted-foreground">{c.imageCredit ?? ""}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-bold text-violet">
          Ontdek de mogelijkheden{" "}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </>
  );
  const classes =
    "group relative flex h-auto flex-1 flex-col items-stretch justify-start gap-0 whitespace-normal overflow-hidden rounded-3xl bg-card p-0 text-left shadow-card ring-1 ring-border transition-all duration-300 hover:-translate-y-1 hover:bg-card hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet";
  return onSelect ? (
    <Button variant="ghost" onClick={onSelect} className={classes}>
      {content}
    </Button>
  ) : (
    <Button variant="ghost" asChild className={classes}>
      <Link
        to="/"
        hash="aanvraag"
        search={{ event: c.preselect[0], service: c.servicePreset?.[0], note: c.notePreset }}
      >
        {content}
      </Link>
    </Button>
  );
}

const categoryDetails = {
  "Feesten & partijen": "/kinderfeestje-organiseren-zwolle",
  "Goochelaar op een kinderfeest": "/kinderfeestje-organiseren-zwolle",
  Kinderclown: "/kinderfeestje-organiseren-zwolle",
  Springkussens: "/springkussens-huren-zwolle",
  "Maatwerk & bijzondere evenementen": "/buurtfeest-organiseren-zwolle",
} as const;

export function Services({
  onSelect,
  onCta,
}: {
  onSelect: (category: (typeof CATEGORIES)[number]) => void;
  onCta: () => void;
}) {
  return (
    <section id="diensten" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <Balloons count={3} className="absolute -left-4 top-10 hidden w-28 lg:block xl:w-36" />
      <Confetti className="absolute right-8 top-16 hidden w-28 opacity-80 md:block" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionIntro
          eyebrow="Onze mogelijkheden"
          title="Meer mogelijkheden voor jouw evenement"
          intro="Van een bijzondere sfeeract tot extra feestvoorzieningen. De sfeerfoto’s zijn illustratief en helpen je mogelijkheden te ontdekken; we stemmen de invulling persoonlijk af."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {CATEGORIES.map((c) => {
            const detail = categoryDetails[c.title as keyof typeof categoryDetails];
            return (
              <div key={c.title} className="flex flex-col">
                <ServiceCard c={c} onSelect={() => onSelect(c)} />
                {detail && (
                  <Link
                    to={detail}
                    className="mt-3 inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold text-violet hover:underline"
                  >
                    Meer informatie <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Button variant="brand" size="xl" onClick={onCta}>
            Stel jouw evenement samen <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}

export function IconCard({ icon, label }: { icon: Icon; label: string }) {
  return (
    <li className="group flex items-center gap-4 rounded-2xl border border-sidebar-border bg-night-foreground/[0.04] p-4 transition-colors hover:border-gold/50 hover:bg-night-foreground/[0.07] sm:flex-col sm:items-start sm:p-6">
      <IconBadge icon={icon} size="lg" />
      <span className="font-display text-base font-semibold leading-snug text-night-foreground">
        {label}
      </span>
    </li>
  );
}

export function Features({ onCta }: { onCta: () => void }) {
  return (
    <section className="relative overflow-hidden bg-gradient-night py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-violet/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionIntro
          dark
          eyebrow="Wat kunnen wij verzorgen?"
          title="Meer mogelijkheden voor jouw feest"
          intro="Entertainment staat centraal. Ook onze bestaande feestdiensten blijven beschikbaar als wensen voor jouw aanvraag; de invulling bespreken we persoonlijk."
        />
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <IconCard key={f.label} {...f} />
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Button variant="gold" size="xl" onClick={onCta}>
            Vertel ons jouw plannen <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}

const PHOTOS = [
  {
    src: streetParty,
    alt: "Straatfeest met lange tafels en slingers tussen de huizen",
    cls: "col-span-2 row-span-2",
  },
  { src: kidsParty, alt: "Kinderfeest met ballonnen en zaklopen in de tuin", cls: "lg:row-span-2" },
  { src: foodtruck, alt: "Frietwagen met bezoekers op een dorpsplein", cls: "" },
  { src: braderie, alt: "Kleine braderie met marktkraampjes en vlaggetjes", cls: "" },
  {
    src: gardenLights,
    alt: "Tuinfeest met lichtsnoeren en vrienden aan tafel",
    cls: "lg:row-span-2",
  },
  {
    src: festival,
    alt: "Dorpsfeest met lokale band en dansende buren",
    cls: "col-span-2 row-span-2",
  },
  {
    src: corporate,
    alt: "Informele bedrijfsborrel met BBQ en statafels",
    cls: "col-span-2 lg:col-span-1",
  },
  {
    src: familyTent,
    alt: "Familiefeest met taart onder een feesttent",
    cls: "col-span-2 lg:col-span-1",
  },
];

export function Gallery({ onCta }: { onCta: () => void }) {
  return (
    <section
      id="sfeer"
      className="relative overflow-hidden bg-[linear-gradient(to_bottom,var(--color-cream),var(--color-background)_260px)] py-20 sm:py-28"
    >
      <Bunting
        className="absolute -left-10 top-0 hidden w-80 -rotate-[8deg] md:block lg:w-[28rem]"
        flags={7}
      />
      <Balloons count={2} className="absolute -right-6 top-24 hidden w-24 lg:block xl:w-32" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionIntro
          eyebrow="Sfeerimpressie"
          title="Beleef de sfeer"
          intro="Inspiratie voor buurtfeesten, kinderfeestjes, braderieën en tuinfeesten. Deze sfeerbeelden illustreren mogelijkheden; het zijn geen foto's van uitgevoerde Sfeermakers-projecten."
        />
        <div className="grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[190px] sm:gap-4 lg:grid-cols-4">
          {PHOTOS.map((p) => (
            <figure key={p.alt} className={`group relative overflow-hidden rounded-2xl ${p.cls}`}>
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                width={1024}
                height={768}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent p-3 text-xs text-night-foreground opacity-0 transition-opacity group-hover:opacity-100">
                {p.alt}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button variant="brand" size="xl" onClick={onCta}>
            Stel jouw evenement samen <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    icon: Lightbulb,
    title: "Vertel ons je plannen",
    text: "Kies een sfeeract of stel de onderdelen van jouw evenement samen.",
  },
  {
    icon: MessagesSquare,
    title: "Wij denken met je mee",
    text: "We bespreken de mogelijkheden en maken een passend voorstel.",
  },
  {
    icon: PartyPopper,
    title: "Geniet van het moment",
    text: "De gekozen act voegt sfeer toe aan jouw evenement, zodat bezoekers kunnen genieten.",
  },
];

export function ProcessSteps() {
  return (
    <section
      id="werkwijze"
      className="bg-[linear-gradient(to_bottom,var(--color-background),var(--color-cream)_260px)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro
          eyebrow="Zo werkt het"
          title="Van jouw idee naar een onvergetelijk evenement"
        />
        <ol className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="relative rounded-3xl bg-card p-7 shadow-card ring-1 ring-border"
            >
              <div className="flex items-center justify-between">
                <IconBadge icon={s.icon} size="lg" />
                <span className="font-display text-5xl font-extrabold text-accent">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-primary">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CTASection({ onCta }: { onCta: () => void }) {
  return (
    <section className="bg-background px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-night shadow-soft lg:grid-cols-2">
        <div className="relative order-2 p-8 sm:p-12 lg:order-1 lg:p-16">
          <Confetti className="absolute right-6 top-6 hidden w-24 opacity-70 sm:block" />
          <p className="eyebrow text-gold">Klaar voor iets bijzonders?</p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-night-foreground sm:text-5xl">
            Maak van jouw plannen iets <span className="text-gold-shine">bijzonders.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-night-foreground/75">
            Van een verrassende ontvangst tot een karaktervol typetje. Persoonlijk entertainment dat
            aansluit op jouw evenement, door heel Nederland.
          </p>
          <Button variant="gold" size="xl" className="mt-8" onClick={onCta}>
            Vraag entertainment aan <ArrowRight />
          </Button>
        </div>
        <div className="relative order-1 min-h-56 lg:order-2">
          <Balloons count={1} className="absolute right-4 top-3 z-10 w-16 sm:w-20" />
          <img
            src={theatricalSurprise}
            alt="Sfeerimpressie van een theatrale verrassing met paarse gordijnen en warm licht"
            loading="lazy"
            width={1536}
            height={1024}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent lg:bg-gradient-to-r" />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[linear-gradient(to_bottom,oklch(0.27_0.13_295),var(--color-night)_240px)] text-night-foreground"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <img src={logo} alt="De Sfeermakers Evenementen" loading="lazy" className="h-20 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-night-foreground/70">
            Bijzondere sfeeracts, straattheater en interactief entertainment voor jong en oud.
            Vanuit ons hoofdkantoor in Zwolle, door heel Nederland.
          </p>
        </div>
        <div>
          <h2 className="eyebrow text-gold">Diensten</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link
                to="/diensten"
                className="inline-flex items-center gap-1 font-semibold hover:text-gold"
              >
                Alle diensten <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </li>
            <li>
              <Link to="/acts" className="hover:text-gold">
                Alle acts
              </Link>
            </li>
            {actCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/diensten/$category"
                  params={{ category: c.slug }}
                  className="hover:text-gold"
                >
                  {c.name}
                </Link>
              </li>
            ))}
            {serviceLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-gold">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {siteConfig.contact.phoneVerified && (
              <li>
                <a
                  className="flex items-center gap-3 hover:text-gold"
                  href={siteConfig.contact.phoneHref}
                >
                  <Phone className="h-4 w-4 text-gold" />
                  {siteConfig.contact.phone}
                </a>
              </li>
            )}
            {siteConfig.contact.websiteVerified && (
              <li>
                <a
                  className="flex items-center gap-3 hover:text-gold"
                  href={siteConfig.contact.website}
                >
                  <Globe className="h-4 w-4 text-gold" />
                  Bedrijfswebsite
                </a>
              </li>
            )}
            <li className="flex items-center gap-3 text-night-foreground/70">
              <Mail className="h-4 w-4 text-gold" />{" "}
              <Link to="/contact" className="hover:text-gold">
                Contact en entertainment aanvragen
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-gold">Ontdek</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/hoe-het-werkt" className="inline-flex items-center gap-1 hover:text-gold">
                Hoe het werkt <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </li>
            {(
              [
                ["sfeer", "Sfeerimpressie"],
                ["aanvraag", "Evenement samenstellen"],
              ] as const
            ).map(([h, l]) => (
              <li key={h}>
                <Link
                  to="/"
                  hash={h}
                  search={h === "aanvraag" ? { request: "event" } : {}}
                  className="inline-flex items-center gap-1 hover:text-gold"
                >
                  {l} <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
            <li>
              <Link to="/over-ons" className="hover:text-gold">
                Over ons
              </Link>
            </li>
            <li>
              <Link to="/acts-in-beeld" className="hover:text-gold">
                Acts in beeld
              </Link>
            </li>
            <li>
              <Link to="/zakelijk-samenwerken" className="hover:text-gold">
                Zakelijk samenwerken
              </Link>
            </li>
            <li>
              <Link to="/entertainment-zorginstellingen" className="hover:text-gold">
                Entertainment voor ouderen
              </Link>
            </li>
            {siteConfig.socialLinks.map(link => <li key={link.url}><a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-gold">{link.label}<ArrowUpRight className="h-4 w-4" /></a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-sidebar-border py-5 text-center text-xs text-night-foreground/50">
        © {new Date().getFullYear()} De Sfeermakers Evenementen
      </div>
    </footer>
  );
}
