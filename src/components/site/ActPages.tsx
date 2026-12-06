import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Play,
  Share2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  acts,
  actCategories,
  relatedActs,
  findActCategory,
  nationwide,
  requestChoiceLabel,
  type Act,
  type ActCategory,
} from "@/content/acts";
import { Header } from "./Header";
import { Footer, SectionIntro } from "./Sections";
import { CompactRequestForm } from "./CompactRequestForm";
import { emptyRequest } from "@/lib/request";
import { siteOrigin } from "@/lib/site-config";
import theatricalBusiness from "@/assets/theatrical-business.jpg";

export function ActRequestButton({
  act,
  category,
  label = "Vraag vrijblijvend entertainment aan",
  className = "",
  surprise = false,
}: {
  act?: Act | undefined;
  category?: ActCategory | undefined;
  label?: string;
  className?: string;
  surprise?: boolean;
}) {
  return (
    <Button variant="gold" size="xl" className={className} asChild>
      <Link
        to="/"
        hash="aanvraag"
        search={{
          ...(act ? { act: act.slug } : {}),
          ...(category ? { category: category.slug } : {}),
          ...(!act && !category ? { choice: surprise ? ("surprise" as const) : ("help" as const) } : {}),
          request: "act",
        }}
        onClick={() =>
          window.__lovableEvents?.track?.("project.act_request_clicked", {
            selection: act?.slug ?? category?.slug ?? (surprise ? "surprise" : "help"),
            kind: act ? "act" : category ? "category" : surprise ? "surprise" : "help",
          })
        }
      >
        {label}
        <ArrowRight />
      </Link>
    </Button>
  );
}

export function ActCard({ act }: { act: Act }) {
  const image = act.images[0];
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <Link
        to="/acts/$slug"
        params={{ slug: act.slug }}
        className="relative block aspect-[4/5] overflow-hidden bg-muted"
        aria-label={`Ontdek ${act.name}`}
      >
        {image && (
          <img
            src={image.url}
            alt={image.alt}
            width={800}
            height={1000}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        )}
        {act.video && (
          <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-night text-gold">
            <Play className="h-5 w-5" />
            <span className="sr-only">Met actvideo</span>
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-violet">
          {actCategories.find((c) => c.slug === act.category)?.name}
        </p>
        <h3 className="mt-2 text-xl font-bold text-primary">
          <Link to="/acts/$slug" params={{ slug: act.slug }}>
            {act.name}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{act.intro}</p>
        <Button variant="link" asChild className="mt-4 justify-start px-0">
          <Link to="/acts/$slug" params={{ slug: act.slug }}>
            Ontdek deze act <ArrowRight />
          </Link>
        </Button>
      </div>
    </article>
  );
}

export function BusinessSpotlight() {
  return (
    <section className="bg-night py-16 text-night-foreground sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="relative min-h-72 overflow-hidden rounded-3xl">
          <img
            src={theatricalBusiness}
            alt="Sfeerimpressie van een theatrale ontvangst tijdens een informele zakelijke borrel"
            width={1536}
            height={1024}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-xs text-night-foreground">
            Sfeerimpressie
          </span>
        </div>
        <div>
          <p className="eyebrow text-gold">Zakelijk met karakter</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            Entertainment dat jouw gasten samenbrengt
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-night-foreground/80">
            Voor een bedrijfsfeest, personeelsborrel, open dag of zakelijk programma. Kies een
            voorbeeldact of laat Sfeermaker een theatrale invulling op maat voorstellen.
          </p>
          <ul className="mt-6 space-y-3 text-night-foreground/85">
            {["Eén persoonlijk aanspreekpunt", "Afgestemd op gasten en gewenste sfeer", "Entertainment als aanvulling op jouw programma"].map(
              (item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="h-5 w-5 shrink-0 text-gold" /> {item}
                </li>
              ),
            )}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ActRequestButton category={findActCategory("bedrijfsentertainment")} label="Vraag zakelijk advies" />
            <Button variant="glass" size="xl" asChild>
              <Link to="/zakelijk-samenwerken">
                Zakelijk samenwerken <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ActVideo({ act }: { act: Act }) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!act.video) return null;
  const image = act.images[0];
  return (
    <div>
      <Button
        variant="ghost"
        className="group relative h-auto w-full overflow-hidden rounded-lg bg-muted p-0"
        aria-label={`Bekijk video van ${act.name}`}
        onClick={() => {
          setFailed(false);
          setOpen(true);
          window.__lovableEvents?.track?.("project.act_video_opened", { act: act.slug });
        }}
      >
        <div className="aspect-video w-full">
          {image && (
            <img
              src={image.url}
              alt={image.alt}
              width={960}
              height={540}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          )}
        </div>
        <span className="absolute inset-0 grid place-items-center bg-night/20">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-gold text-gold-foreground shadow-soft">
            <Play className="h-7 w-7" />
          </span>
        </span>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90svh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-lg">
          <DialogTitle>{act.name} in actie</DialogTitle>
          <DialogDescription>Een echt voorbeeld uit het actaanbod van Sfeermaker.</DialogDescription>
          {open &&
            (failed ? (
              <div className="rounded-lg bg-muted p-6">
                <p>Deze video is momenteel niet beschikbaar.</p>
                <Button variant="link" asChild>
                  <a href={act.source} target="_blank" rel="noopener noreferrer">
                    Bekijk de act bij Stephan Wüst <ArrowRight />
                  </a>
                </Button>
              </div>
            ) : act.video.kind === "mp4" ? (
              <video
                controls
                playsInline
                preload="metadata"
                poster={image?.url}
                className="aspect-video w-full bg-night"
                onError={() => setFailed(true)}
                onPlay={() =>
                  window.__lovableEvents?.track?.("project.act_video_played", { act: act.slug })
                }
              >
                <source src={act.video.url} type="video/mp4" />
                <p>Je browser kan deze video niet afspelen.</p>
              </video>
            ) : (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${act.video.url}`}
                title={`${act.name} in actie`}
                className="aspect-video w-full"
                allow="fullscreen; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                onError={() => setFailed(true)}
              />
            ))}
          <div className="flex flex-wrap gap-3">
            <ActRequestButton act={act} label="Vraag deze act aan" />
            <Button variant="link" asChild>
              <Link to="/acts/$slug" params={{ slug: act.slug }}>
                Bekijk de act <ArrowRight />
              </Link>
            </Button>
          </div>
          <a
            href={act.source}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-violet underline"
          >
            Bron: Stephan Wüst Entertainment
          </a>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function ActsInAction({ title = "Bekijk onze acts in actie" }: { title?: string }) {
  return (
    <section id="sfeer" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionIntro
          eyebrow="Entertainment in actie"
          title={title}
          intro="Deze beelden van onze samenwerkingspartner laten acts en eerdere optredens zien, ter inspiratie voor jouw feest. Iedere aanvraag is anders: samen stemmen we het personage, de interactie en de sfeer af op jouw gasten en wensen."
        />
        <div className="grid gap-8 md:grid-cols-2">
          {acts
            .filter((a) => a.video)
            .map((a) => (
              <article key={a.slug}>
                <ActVideo act={a} />
                <h3 className="mt-4 text-2xl font-bold text-primary">{a.name}</h3>
                <p className="mt-2 text-muted-foreground">{a.intro}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <ActRequestButton act={a} label="Vraag deze act aan" />
                  <Button variant="link" asChild className="px-0">
                    <Link to="/acts/$slug" params={{ slug: a.slug }}>
                      Ontdek deze act <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="brand" size="xl" asChild>
            <Link to="/acts">
              Ontdek alle sfeeracts <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ShareAct({ act }: { act: Act }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button
        variant="soft"
        size="xl"
        onClick={async () => {
          const url = new URL(`/acts/${act.slug}`, siteOrigin).href;
          try {
            if (navigator.share) await navigator.share({ title: act.name, text: act.intro, url });
            else {
              await navigator.clipboard.writeText(url);
              setCopied(true);
            }
          } catch {
            setFailed(true);
          }
        }}
      >
        <Share2 />
        {copied ? "Link gekopieerd" : "Deel deze act"}
      </Button>
      {failed && (
        <p className="mt-2 text-sm text-muted-foreground" role="status">
          Delen is niet beschikbaar. Kopieer het adres uit je browser.
        </p>
      )}
    </>
  );
}

export function ActDetailPage({ act }: { act: Act }) {
  const image = act.images[0];
  const category = actCategories.find((c) => c.slug === act.category);
  return (
    <>
      <Header solid />
      <main className="bg-cream pt-28 sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            className="flex flex-wrap items-center gap-2 text-sm text-violet"
            aria-label="Broodkruimel"
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/acts">Sfeeracts</Link>
            {category && (
              <>
                <span>/</span>
                <Link to="/acts" search={{ category: category.slug }}>
                  {category.name}
                </Link>
              </>
            )}
            <span>/</span>
            <span aria-current="page">{act.name}</span>
          </nav>
          <p className="eyebrow mt-8 text-violet">{category?.name ?? "Sfeeract"}</p>
          <h1 className="mt-3 text-4xl font-extrabold text-primary [overflow-wrap:anywhere] sm:text-6xl">
            {act.name}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {act.intro}
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-primary">Jouw feest, jouw invulling.</strong>{" "}
            Dit personage geeft een indruk van de mogelijkheden, geen vast programma.
            Iedere aanvraag is anders. We luisteren naar jouw ideeën en stemmen de act samen
            op maat af op de gasten, gelegenheid en sfeer die jij voor ogen hebt.
          </p>
          <div className="my-8 flex flex-wrap gap-3">
            <ActRequestButton act={act} label="Vraag deze act aan" />
            <ShareAct act={act} />
          </div>
          <div className="grid gap-8 pb-16 lg:grid-cols-2">
            {image && (
              <figure className="bg-muted">
                <img
                  src={new URL(image.url, siteOrigin).href}
                  alt={image.alt}
                  width={960}
                  height={1200}
                  fetchPriority="high"
                  className="max-h-[650px] w-full object-contain"
                />
                <figcaption className="p-3 text-sm text-muted-foreground">
                  {act.name} · Stephan Wüst Entertainment
                </figcaption>
              </figure>
            )}
            <div className="py-4">
              <h2 className="text-3xl font-bold text-primary">Wat kunnen bezoekers verwachten?</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {act.description}
              </p>
              <h2 className="mt-8 text-2xl font-bold text-primary">Voor welke evenementen?</h2>
              <ul className="mt-4 space-y-3">
                {act.events.map((e) => (
                  <li key={e} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-violet" />
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                Deze act van samenwerkingspartner Stephan Wüst kun je via Sfeermaker aanvragen.
                Vertel ons waar en wanneer jouw evenement plaatsvindt; de invulling en mogelijkheden
                stemmen we persoonlijk af.
              </p>
            </div>
          </div>
        </div>
        {act.images.length > 1 && (
          <section className="bg-background py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <h2 className="mb-6 text-3xl font-bold text-primary">Het personage in beeld</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {act.images.slice(1).map((i) => (
                  <img
                    key={i.url}
                    src={i.url}
                    alt={i.alt}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="aspect-[4/5] w-full bg-muted object-contain"
                  />
                ))}
              </div>
            </div>
          </section>
        )}
        {act.video && (
          <section className="bg-background py-12">
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <h2 className="mb-6 text-3xl font-bold text-primary">{act.name} in actie</h2>
              <ActVideo act={act} />
            </div>
          </section>
        )}
        <section className="bg-cream py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="mb-8 text-3xl font-bold text-primary">Meer acts die hierbij passen</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedActs(act).map((a) => (
                <ActCard key={a.slug} act={a} />
              ))}
            </div>
          </div>
        </section>
        <section className="bg-night py-16 text-center text-night-foreground">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-3xl font-bold">{act.name} op jouw evenement?</h2>
            <p className="mt-4">Deel jouw ideeën. Samen maken we een persoonlijk voorstel dat bij jouw feest past.</p>
            <ActRequestButton act={act} label="Vraag deze act aan" className="mt-8" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function ContentUnavailable() {
  return (
    <>
      <Header solid />
      <main className="bg-cream px-4 py-40 text-center">
        <h1 className="text-4xl font-bold text-primary">Dit aanbod is niet gevonden</h1>
        <Button variant="brand" asChild className="mt-8">
          <Link to="/acts">
            Bekijk onze acts <ArrowRight />
          </Link>
        </Button>
      </main>
      <Footer />
    </>
  );
}

export function BusinessPage() {
  return (
    <>
      <Header solid />
      <main className="bg-cream pt-28 sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          <p className="eyebrow text-violet">Samen meer sfeer</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold text-primary sm:text-6xl">
            Jouw partner voor entertainment
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Voor eventbureaus, bedrijven, winkelcentra, festivalorganisatoren, gemeenten en andere
            instellingen. Sfeermaker voegt karaktervolle sfeeracts toe aan jouw programma.{" "}
            {nationwide}.
          </p>
          <Button variant="gold" size="xl" asChild className="mt-8">
            <a
              href="#zakelijke-aanvraag"
              onClick={() => window.__lovableEvents?.track?.("project.business_request_clicked")}
            >
              Bespreek de mogelijkheden <ArrowRight />
            </a>
          </Button>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Entertainment als aanvulling",
                text: "Typetjes, ontvangstacts en mobiel entertainment binnen een groter evenement. Onze specialisatie is sfeer en entertainment, niet de volledige organisatie.",
              },
              {
                title: "Afgestemd op jouw evenement",
                text: "We bespreken doelgroep, locatie en de rol van de act in het programma. De concrete mogelijkheden worden per aanvraag afgestemd.",
              },
              {
                title: "Eén aanspreekpunt",
                text: "Je legt je entertainmentvraag bij Sfeermaker neer. We bespreken welke acts en samenwerking passen bij jouw plannen.",
              },
            ].map((i) => (
              <div key={i.title} className="border-t border-border pt-5">
                <h2 className="text-2xl font-bold text-primary">{i.title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{i.text}</p>
              </div>
            ))}
          </div>
          <section className="mt-14 border-t border-border pt-8">
            <h2 className="text-3xl font-bold text-primary">Mogelijkheden voor jouw organisatie</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Bedrijven en personeelsverenigingen",
                  text: "Een theatrale ontvangst, een komisch typetje of een vrolijk fotomoment, afgestemd op jouw gasten.",
                  category: "bedrijfsentertainment",
                },
                {
                  title: "Winkelcentra en gemeenten",
                  text: "Interactieve typetjes tussen winkelend publiek of bezoekers van een markt, passend bij de gewenste sfeer.",
                  category: "straattheater",
                },
                {
                  title: "Festivals en eventbureaus",
                  text: "Mobiel straattheater en karaktervolle typetjes als aanvulling op jouw programma.",
                  category: "straattheater",
                },
              ].map((item) => (
                <div key={item.title}>
                  <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
                  <Button variant="link" asChild className="mt-3 px-0">
                    <Link to="/acts" search={{ category: item.category }}>
                      Bekijk passende acts <ArrowRight />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
            <Button variant="link" asChild className="mt-5 px-0">
              <Link to="/acts" search={{ category: "zorginstellingen" }}>
                Entertainment voor zorginstellingen <ArrowRight />
              </Link>
            </Button>
          </section>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {acts
              .filter((a) => a.category === "bedrijfsentertainment")
              .map((a) => (
                <ActCard key={a.slug} act={a} />
              ))}
          </div>
        </div>
        <section id="zakelijke-aanvraag" className="scroll-mt-24 bg-background py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="mb-8 text-3xl font-bold text-primary">
              Zakelijke samenwerking aanvragen
            </h2>
            <CompactRequestForm
              business
              initialState={{ ...emptyRequest("help"), event: "bedrijfsfeest" }}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
