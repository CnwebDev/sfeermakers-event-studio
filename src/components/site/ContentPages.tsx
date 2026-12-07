import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "./Header";
import { Footer, SectionIntro } from "./Sections";
import { Bunting } from "./Decorations";
import { PartyConfetti } from "./PartyConfetti";
import { siteConfig } from "@/lib/site-config";
import garden from "@/assets/garden-lights.jpg";
import contactActor from "@/assets/contact-theatrical-actor.jpg";

export function RequestButton({
  className = "",
  label = "Vraag entertainment aan",
  onRequest,
}: {
  className?: string;
  label?: string | undefined;
  onRequest?: (() => void) | undefined;
}) {
  const content = (
    <>
      {label} <ArrowRight />
    </>
  );

  if (onRequest) {
    return (
      <Button variant="gold" size="xl" className={className} onClick={onRequest}>
        {content}
      </Button>
    );
  }

  return (
    <Button variant="gold" size="xl" className={className} asChild>
      <Link to="/" hash="aanvraag" search={{ request: "act", choice: "help" }}>
        {content}
      </Link>
    </Button>
  );
}

export function ContentHero({
  title,
  intro,
  image,
  alt,
  imageClassName = "object-center",
  eyebrow = "De Sfeermakers · Vanuit Zwolle, door heel Nederland",
  requestLabel,
  onRequest,
}: {
  title: string;
  intro: string;
  image: string;
  alt: string;
  imageClassName?: string;
  eyebrow?: string | undefined;
  requestLabel?: string | undefined;
  onRequest?: (() => void) | undefined;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-night pb-16 pt-32 text-night-foreground sm:pb-20 sm:pt-40">
      <img
        src={image}
        alt={alt}
        width={1024}
        height={768}
        fetchPriority="high"
        className={`absolute inset-0 -z-20 h-full w-full object-cover ${imageClassName}`}
      />
      <div className="absolute inset-0 -z-10 bg-hero-side" />
      <PartyConfetti />
      <Bunting className="absolute right-0 top-20 -z-10 hidden w-80 md:block" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-night-foreground/90">{intro}</p>
        <RequestButton className="mt-8" label={requestLabel} onRequest={onRequest} />
      </div>
    </section>
  );
}

export function FAQ({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="mb-8 text-3xl font-bold text-primary">Veelgestelde vragen</h2>
        <div className="divide-y divide-border">
          {items.map((i) => (
            <details key={i.question} className="py-5">
              <summary className="cursor-pointer font-display text-lg font-semibold text-primary focus-visible:outline-2 focus-visible:outline-violet">
                {i.question}
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{i.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocalSection() {
  return (
    <section className="bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <MapPin className="mx-auto h-8 w-8 text-violet" />
        <h2 className="mt-4 text-3xl font-bold text-primary">
          Sfeeracts vanuit Zwolle, door heel Nederland
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Bijzondere acts, straattheater en interactief entertainment voor feesten, bedrijven en
          publieksactiviteiten. Ons hoofdkantoor staat in Zwolle, maar we brengen sfeer en beleving
          naar evenementen door heel Nederland. We zijn gespecialiseerd in sfeer en entertainment,
          niet in verhuur of volledige evenementorganisatie.
        </p>
        <Button variant="brand" size="xl" className="mt-8" asChild>
          <Link to="/acts">
            Ontdek onze sfeeracts <ArrowRight />
          </Link>
        </Button>
        <p className="mt-6 flex justify-center gap-6">
          <Link to="/over-ons" className="font-semibold text-violet hover:underline">
            Over ons
          </Link>
          <Link to="/contact" className="font-semibold text-violet hover:underline">
            Contact
          </Link>
        </p>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <>
      <Header solid />
      <main>
        <ContentHero
          title="Over De Sfeermakers"
          intro="Persoonlijk entertainment, bijzondere acts en karaktervolle typetjes voor jong en oud. Vanuit ons hoofdkantoor in Zwolle, door heel Nederland."
          image={garden}
          alt="Gezellig tuinfeest met lichtsnoeren"
        />
        <section className="bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <SectionIntro
              eyebrow="Aangenaam"
              title="Alles begint met jouw idee"
              intro="De Sfeermakers brengt sfeer en beleving naar particuliere en zakelijke evenementen. Van straattheater en thema-acts tot ontvangstacts en persoonlijk maatwerk. We zijn specialist in sfeer en entertainment, niet in verhuur of volledige evenementorganisatie."
            />
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Persoonlijk en op maat",
                  text: "Jouw wensen vormen het uitgangspunt voor het bespreken van de mogelijkheden.",
                },
                {
                  title: "Gezellig en toegankelijk",
                  text: "Van een kinderfeestje tot een personeelsborrel: de presentatie draait om samen vieren.",
                },
                {
                  title: "Veel mogelijkheden",
                  text: "Straattheater, ontvangstacts, karaktervolle typetjes en thema-acts geven jouw evenement een eigen sfeer.",
                },
              ].map((x) => (
                <div key={x.title} className="border-t-2 border-gold pt-5">
                  <h3 className="text-xl font-bold text-primary">{x.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{x.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-background py-16">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="text-3xl font-bold text-primary">Ontdek wat bij jouw feest past</h2>
            <p className="mt-5 text-muted-foreground">
              Laat je inspireren door voorbeelden van sfeeracts en ontdek welke sfeer bij jouw
              gelegenheid past. Iedere invulling stemmen we persoonlijk op maat af.
            </p>
            <Button variant="brand" size="xl" className="mt-6" asChild>
              <Link to="/acts">
                Bekijk onze sfeeracts <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
        <LocalSection />
        <section className="bg-night py-16 text-center text-night-foreground">
          <h2 className="px-4 text-3xl font-bold">Vertel ons jouw plannen</h2>
          <RequestButton className="mt-8" />
          <p className="mt-6">
            <Link to="/contact" className="underline underline-offset-4">
              Neem contact op
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <Header solid />
      <main>
        <ContentHero
          title="Contact met De Sfeermakers"
          intro="Een specifieke act op het oog of hulp nodig bij het kiezen? Vraag entertainment aan voor jouw evenement. Vanuit ons hoofdkantoor in Zwolle werken we door heel Nederland."
          image={contactActor}
          alt="Sfeerimpressie van een theatrale acteur die volwassen gasten verwelkomt"
          imageClassName="object-[76%_center] sm:object-top"
        />
        <section className="bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-primary">Een gerichte entertainmentaanvraag</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Kies een act of categorie en geef je naam, e-mailadres, het evenement, de datum en
              plaats door. Een telefoonnummer en aanvullende wensen zijn optioneel. Wil je jouw
              entertainmentwensen uitgebreider toelichten? Gebruik dan de vijf stappen.
            </p>
            <RequestButton className="mt-8" />
            {siteConfig.contact.phoneVerified && (
              <a
                href={siteConfig.contact.phoneHref}
                className="mt-6 flex items-center gap-3 font-semibold text-violet"
              >
                <Phone className="h-5 w-5" />
                {siteConfig.contact.phone}
              </a>
            )}
            <div className="mt-12 border-t border-border pt-8">
              <h2 className="text-2xl font-bold text-primary">
                Hoofdkantoor Zwolle, landelijk actief
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Geef de plaats van jouw evenement door. Vanuit Zwolle verzorgt Sfeermaker
                entertainment en sfeeracts door heel Nederland. De invulling op jouw locatie
                bespreken we persoonlijk.
              </p>
              <Link
                to="/hoe-het-werkt"
                className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-violet"
              >
                Zo werkt het <ArrowRight />
              </Link>
            </div>
          </div>
        </section>
        <FAQ
          items={[
            {
              question: "Welke gegevens zijn verplicht?",
              answer:
                "Voor een gerichte actaanvraag zijn naam, geldig e-mailadres, type evenement en act of categorie verplicht. Je kunt ook Help mij de juiste act kiezen selecteren. Datum, plaats, telefoon en aanvullende wensen kun je aanvullen als je ze weet.",
            },
            {
              question: "Kan ik mijn keuzes nog wijzigen?",
              answer:
                "Ja. De gekozen act of categorie is aanpasbaar. In het uitgebreide formulier kun je met Vorige en de Wijzig-knoppen eerdere keuzes aanpassen.",
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
