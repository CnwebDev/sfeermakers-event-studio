import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "./Header";
import { Footer, SectionIntro } from "./Sections";
import { Bunting } from "./Decorations";
import { PartyConfetti } from "./PartyConfetti";
import { localServices, serviceLinks, type LocalService } from "@/content/local-services";
import { siteConfig } from "@/lib/site-config";
import garden from "@/assets/garden-lights.jpg";
import family from "@/assets/family-tent.jpg";

export function RequestButton({
  service,
  className = "",
}: {
  service?: LocalService | undefined;
  className?: string;
}) {
  return (
    <Button variant="gold" size="xl" className={className} asChild>
      <Link
        to="/"
        hash="aanvraag"
        search={{
          event: service?.event,
          service: service?.service,
          note: service?.note,
          ...(service ? {} : { request: "act" as const }),
        }}
      >
        {service ? "Stel je entertainment samen" : "Vraag entertainment aan"} <ArrowRight />
      </Link>
    </Button>
  );
}
export function ContentHero({
  title,
  intro,
  image,
  alt,
  service,
}: {
  title: string;
  intro: string;
  image: string;
  alt: string;
  service?: LocalService;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-night pb-16 pt-32 text-night-foreground sm:pb-20 sm:pt-40">
      <img
        src={image}
        alt={alt}
        width={1024}
        height={768}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-hero-side" />
      <PartyConfetti />
      <Bunting className="absolute right-0 top-20 -z-10 hidden w-80 md:block" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {service && (
          <nav
            aria-label="Broodkruimel"
            className="mb-6 flex flex-wrap items-center gap-2 text-sm text-night-foreground/85"
          >
            <Link to="/" className="hover:text-gold">
              Home
            </Link>
            <span>/</span>
            <Link to="/diensten" className="hover:text-gold">
              Diensten
            </Link>
            <span>/</span>
            <span aria-current="page">{service.label}</span>
          </nav>
        )}
        <p className="eyebrow text-gold">De Sfeermakers · Vanuit Zwolle, door heel Nederland</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-night-foreground/90">{intro}</p>
        <RequestButton service={service} className="mt-8" />
      </div>
    </section>
  );
}
export function ServiceLinkList({ exclude }: { exclude?: string }) {
  return (
    <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4">
      {serviceLinks
        .filter((l) => l.to !== exclude)
        .map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-violet underline-offset-4 hover:underline"
            >
              {l.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </li>
        ))}
    </ul>
  );
}
export function FAQ({ items }: { items: LocalService["faq"] }) {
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
export function LocalServicePage({ page }: { page: LocalService }) {
  return (
    <>
      <Header solid />
      <main>
        <ContentHero
          title={page.title}
          intro={page.intro}
          image={page.image}
          alt={page.alt}
          service={page}
        />
        <section className="bg-cream py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">
              De mogelijkheden in het kort
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {page.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-3 rounded-xl bg-background p-4 font-semibold text-primary shadow-sm"
                >
                  <Check className="h-5 w-5 shrink-0 text-gold" />
                  {h}
                </li>
              ))}
            </ul>
            <div
              className={`mt-8 grid grid-cols-2 gap-3 sm:gap-4 ${page.gallery.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}
            >
              {page.gallery.map((g, i) => (
                <img
                  key={g.alt}
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  width={600}
                  height={450}
                  className={`aspect-[4/3] w-full rounded-2xl object-cover ${page.gallery.length === 3 && i === 0 ? "col-span-2 md:col-span-1" : ""}`}
                />
              ))}
            </div>
          </div>
        </section>
        {page.sections.map((s, i) => (
          <section
            key={s.title}
            className={`${i % 2 ? "bg-cream" : "bg-background"} py-14 sm:py-20`}
          >
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <h2 className="text-3xl font-bold text-primary sm:text-4xl">{s.title}</h2>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                {s.text}
              </p>
              {s.items && (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {s.items.map((item) => (
                    <div key={item.title} className="border-t-2 border-gold pt-5">
                      <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
                    </div>
                  ))}
                </div>
              )}
              {i === 3 && (
                <Button variant="link" className="mt-5 p-0 text-violet" asChild>
                  <Link to="/hoe-het-werkt">
                    Meer over de aanvraag <ArrowRight />
                  </Link>
                </Button>
              )}
            </div>
          </section>
        ))}
        <FAQ items={page.faq} />
        <section className="bg-background py-16">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <h2 className="mb-6 text-3xl font-bold text-primary">
              Meer mogelijkheden voor jouw feest
            </h2>
            <ServiceLinkList exclude={page.path} />
          </div>
        </section>
        <section className="bg-night py-16 text-center text-night-foreground">
          <div className="mx-auto max-w-2xl px-4">
            <h2 className="text-3xl font-bold">Wat gaan we vieren?</h2>
            <p className="mt-4">Geef je wensen door en ontdek wat bij jouw plannen past.</p>
            <RequestButton service={page} className="mt-8" />
            <p className="mt-5">
              <Link to="/contact" className="underline underline-offset-4 hover:text-gold">
                Contact met De Sfeermakers
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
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
        <div className="mt-6">
          <ServiceLinkList />
        </div>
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
              Laat je inspireren door voorbeelden van sfeeracts, ontdek de entertainmentcategorieën
              en ontdek wat bij jouw gelegenheid past.
            </p>
            <Button variant="brand" size="xl" className="mt-6" asChild>
              <Link to="/diensten">
                Bekijk alle diensten <ArrowRight />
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
          image={family}
          alt="Familiefeest onder een feesttent"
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
                Zo werkt het <ArrowRight className="h-4 w-4" />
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
