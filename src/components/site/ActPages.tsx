import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  HeartHandshake,
  Music2,
  Play,
  Share2,
  Sparkles,
  Users,
  Building2,
  Store,
  Landmark,
  PartyPopper,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  acts,
  actCategories,
  homepageActCategories,
  relatedActs,
  findAct,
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
import theatricalWelcome from "@/assets/theatrical-welcome.jpg";
import theatricalStreet from "@/assets/theatrical-street.jpg";
import theatricalBusiness from "@/assets/theatrical-business.jpg";
import theatricalSurprise from "@/assets/theatrical-surprise.jpg";
import kidsParty from "@/assets/kids-party.jpg";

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

const homepageCategoryImages: Record<string, { url: string; alt: string }> = {
  straattheater: {
    url: theatricalStreet,
    alt: "Sfeerimpressie van interactief straattheater op een Nederlandse markt",
  },
  kinderentertainment: {
    url: kidsParty,
    alt: "Sfeerimpressie van een vrolijk kinderfeest in de tuin",
  },
  bedrijfsentertainment: {
    url: theatricalBusiness,
    alt: "Sfeerimpressie van een theatrale act tijdens een informele bedrijfsborrel",
  },
  seizoensacts: {
    url: theatricalSurprise,
    alt: "Sfeerimpressie van een theatraal themamoment met paarse gordijnen",
  },
  zorginstellingen: {
    url: theatricalWelcome,
    alt: "Sfeerimpressie van een persoonlijke theatrale ontmoeting tussen gasten",
  },
};

export function CategoryCards({ homepage = false }: { homepage?: boolean }) {
  const categories = homepage ? homepageActCategories : actCategories;
  const entries = categories.map((c) => ({ category: c, title: c.name, featured: c.featured }));
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map(({ category, title, featured }) => {
        const image = homepage
          ? homepageCategoryImages[category.slug]
          : findAct(featured)?.images[0];
        return (
          <Link
            key={title}
            to="/diensten/$category"
            params={{ category: category.slug }}
            className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-soft"
          >
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              {image ? (
                <img
                  src={image.url}
                  alt={image.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className={`h-full w-full ${homepage ? "object-cover" : "object-contain"} transition-transform duration-500 motion-safe:group-hover:scale-[1.03]`}
                />
              ) : (
                <div className="grid h-full place-items-center bg-accent text-primary">
                  <Music2 className="h-16 w-16" />
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-bold text-primary">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {category.intro}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold text-violet">
                Bekijk de mogelijkheden <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function AtmosphereActs() {
  return (
    <section id="sfeeracts" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionIntro
          eyebrow="Theater dat mensen verbindt"
          title="Ontdek sfeeracts en mogelijkheden"
          intro="Van een theatrale ontvangst tot humor tussen het publiek. Laat je inspireren door deze illustratieve sfeerbeelden en ontdek voorbeelden uit ons aanbod."
        />
        <CategoryCards homepage />
        <div className="mt-8 grid overflow-hidden rounded-3xl bg-night text-night-foreground shadow-soft lg:grid-cols-2">
          <div className="relative min-h-64">
            <img
              src={theatricalSurprise}
              alt="Sfeerimpressie van paarse theatergordijnen die opengaan voor een feestelijke verrassing"
              width={1536}
              height={1024}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/60 to-transparent lg:bg-gradient-to-r" />
          </div>
          <div className="flex flex-col items-start justify-center p-7 sm:p-10">
            <p className="eyebrow text-gold">Persoonlijk en op maat</p>
            <h3 className="mt-3 text-3xl font-extrabold">Nog geen act gekozen? Verras me maar.</h3>
            <p className="mt-4 leading-relaxed text-night-foreground/80">
              Vertel ons wie er komen, waar je viert en welke sfeer je zoekt. Wij denken mee over
              een verrassende act of een theatrale invulling die bij jouw evenement past.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ActRequestButton surprise label="Verras me maar" />
              <Button variant="glass" size="xl" asChild>
                <Link to="/diensten/$category" params={{ category: "op-maat" }}>
                  Ontdek maatwerk <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button variant="brand" size="xl" asChild>
            <Link to="/acts">
              Bekijk voorbeelden van acts <ArrowRight />
            </Link>
          </Button>
          <Button variant="link" size="xl" asChild>
            <Link to="/" hash="aanvraag" search={{ request: "act", choice: "help" }}>
              Vraag persoonlijk advies <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

const audiences = [
  {
    name: "Kinderfeestjes en particuliere feesten",
    text: "Vrolijke momenten voor families, verjaardagen en feestgezelschappen.",
    category: "kinderentertainment",
    icon: PartyPopper,
  },
  {
    name: "Bedrijfsfeesten en personeel",
    text: "Een theatrale ontvangst, een komisch typetje of een verrassend moment voor je gasten.",
    category: "bedrijfsentertainment",
    icon: Building2,
  },
  {
    name: "Festivals, braderieën en winkelcentra",
    text: "Theatrale typetjes maken contact en brengen het publiek in de juiste stemming.",
    category: "straattheater",
    icon: Store,
  },
  {
    name: "Zorginstellingen en ouderen",
    text: "Persoonlijke aandacht en een passend, herkenbaar entertainmentmoment.",
    category: "zorginstellingen",
    icon: HeartHandshake,
  },
  {
    name: "Gemeenten en publieksactiviteiten",
    text: "Een karaktervol typetje of thema-act als aanvulling op een publieksactiviteit.",
    category: "straattheater",
    icon: Landmark,
  },
  {
    name: "Organisatoren en zakelijke partners",
    text: "Sfeeracts als aanvulling op een groter programma.",
    category: "op-maat",
    icon: Users,
  },
] as const;

export function AudienceSection() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionIntro
          eyebrow="Voor jong en oud"
          title="Voor ieder evenement de juiste sfeer"
          intro="Van een persoonlijke ontmoeting tot levendig entertainment tussen het publiek. Welk evenement organiseer jij?"
        />
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.name} className="border-t border-border pt-5">
              <a.icon className="h-7 w-7 text-violet" />
              <h3 className="mt-4 text-xl font-bold text-primary">{a.name}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{a.text}</p>
              <Button variant="link" asChild className="mt-3 px-0">
                {a.category === "op-maat" ? (
                  <Link to="/zakelijk-samenwerken">
                    Zakelijk samenwerken <ArrowRight />
                  </Link>
                ) : a.category === "zorginstellingen" ? (
                  <Link to="/entertainment-zorginstellingen">
                    Ontdek de mogelijkheden <ArrowRight />
                  </Link>
                ) : (
                  <Link to="/diensten/$category" params={{ category: a.category }}>
                    Ontdek de mogelijkheden <ArrowRight />
                  </Link>
                )}
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="brand" size="xl" asChild>
            <Link to="/zakelijk-samenwerken">
              Bespreek de mogelijkheden <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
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
          intro="Bekijk twee echte voorbeelden uit ons actaanbod en ontdek hoe een personage sfeer en beleving toevoegt."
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
            <Link to="/acts-in-beeld">
              Alle foto's en video's <ArrowRight />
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
            <Link to="/diensten">Diensten</Link>
            <span>/</span>
            {category && (
              <Link to="/diensten/$category" params={{ category: category.slug }}>
                {category.name}
              </Link>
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
            <p className="mt-4">Vertel ons je plannen en bespreek de mogelijkheden.</p>
            <ActRequestButton act={act} label="Vraag deze act aan" className="mt-8" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function CategoryPage({ category }: { category: ActCategory }) {
  const selected = acts.filter(
    (a) => a.category === category.slug || category.slug === "op-maat",
  );
  return (
    <>
      <Header solid />
      <main className="bg-cream pt-28 sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          <nav aria-label="Broodkruimel" className="text-sm text-violet">
            <Link to="/diensten">Diensten</Link> / <span aria-current="page">{category.name}</span>
          </nav>
          <p className="eyebrow mt-8 text-violet">{nationwide}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold text-primary [overflow-wrap:anywhere] sm:text-6xl">
            {category.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {category.intro}
          </p>
          <ActRequestButton category={category} className="mt-8" />
          <h2 className="mt-14 text-3xl font-bold text-primary">De mogelijkheden</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {category.context}
          </p>
          {selected.length > 0 && (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {selected.map((a) => (
                <ActCard key={a.slug} act={a} />
              ))}
            </div>
          )}
          {category.slug === "zorginstellingen" && (
            <Button variant="brand" asChild className="mt-8">
              <Link to="/entertainment-zorginstellingen">
                Meer over entertainment voor ouderen <ArrowRight />
              </Link>
            </Button>
          )}
          {category.slug === "kinderentertainment" && (
            <Button variant="link" asChild className="mt-6 px-0">
              <Link to="/kinderfeestje-organiseren-zwolle">
                Ook goochelen, kinderclowns en springkussens <ArrowRight />
              </Link>
            </Button>
          )}
          <section className="mt-14 border-t border-border pt-10">
            <h2 className="text-3xl font-bold text-primary">Wat helpt bij jouw aanvraag?</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
              De datum, plaats, doelgroep en gewenste sfeer geven richting aan een passend voorstel.
              Sfeermaker is gevestigd in Zwolle en levert entertainment door heel Nederland.
              Prijzen, duur en beschikbaarheid worden voor jouw aanvraag besproken.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {actCategories
                .filter((c) => c.slug !== category.slug)
                .map((c) => (
                  <Link
                    key={c.slug}
                    to="/diensten/$category"
                    params={{ category: c.slug }}
                    className="inline-flex min-h-11 items-center gap-2 font-semibold text-violet"
                  >
                    {c.name}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ))}
            </div>
          </section>
        </div>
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
                text: "Typetjes, ontvangstacts en mobiel entertainment binnen een groter evenement. Niet automatisch de volledige organisatie.",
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
                    <Link to="/diensten/$category" params={{ category: item.category }}>
                      Bekijk passende acts <ArrowRight />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
            <Button variant="link" asChild className="mt-5 px-0">
              <Link to="/entertainment-zorginstellingen">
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

export function CarePage() {
  const category = actCategories.find((c) => c.slug === "zorginstellingen");
  return (
    <>
      <Header solid />
      <main className="bg-cream pt-28 sm:pt-36">
        <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <p className="eyebrow text-violet">Aandacht voor elkaar</p>
          <h1 className="mt-3 text-4xl font-extrabold text-primary sm:text-6xl">
            Entertainment voor ouderen en zorginstellingen
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Een gezellig moment voor bewoners van verzorgingstehuizen, ouderencentra en zorgcentra.
            Sfeermaker denkt mee over persoonlijke interactie en passende sfeer tijdens een
            activiteitenmiddag. {nationwide}.
          </p>
          <ActRequestButton category={category} className="mt-8" label="Bespreek jouw wensen" />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Nostalgie en herkenning",
                text: "Liedjes uit grootmoeders tijd en herkenbare muziek kunnen richting geven aan je wens. Een specifieke muzikale act of artiest stemmen we eerst af.",
              },
              {
                title: "Persoonlijke interactie",
                text: "Vertel ons wat bewoners prettig vinden: rustig contact, samen meedoen of vooral luisteren en kijken. De groep en setting vormen het uitgangspunt.",
              },
              {
                title: "Een passend moment",
                text: "Geef het aantal deelnemers, de beschikbare ruimte en bijzondere aandachtspunten door. Zo bespreken we een voorstel dat aansluit op jouw activiteitenmiddag.",
              },
            ].map((i) => (
              <div key={i.title} className="border-t border-border pt-5">
                <Music2 className="h-7 w-7 text-violet" />
                <h2 className="mt-4 text-2xl font-bold text-primary">{i.title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{i.text}</p>
              </div>
            ))}
          </div>
          <section className="mt-14 border-t border-border pt-10">
            <h2 className="text-3xl font-bold text-primary">Van wens naar voorstel</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Je hoeft nog geen artiest te kiezen. Beschrijf de bewoners, het gewenste thema en de
              praktische mogelijkheden. We bespreken de invulling persoonlijk; concrete uitvoeringen
              en beschikbaarheid worden niet vooraf beloofd.
            </p>
            <ActRequestButton
              category={category}
              label="Help ons passend entertainment kiezen"
              className="mt-8"
            />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
