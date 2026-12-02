import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState, useEffect } from "react";
import { type Category, EVENT_TYPES, SERVICES_NEEDED } from "@/components/site/data";
import { Reviews } from "@/components/site/Reviews";
import { Header } from "@/components/site/Header";
import { Hero, HeroBenefits } from "@/components/site/Hero";
import { CTASection, Footer, ProcessSteps, Services } from "@/components/site/Sections";
import { RequestModal } from "@/components/site/RequestModal";
import { FloatingBalloon } from "@/components/site/FloatingBalloon";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  ActsInAction,
  BusinessSpotlight,
} from "@/components/site/ActPages";
import { findAct, findActCategory } from "@/content/acts";

export const Route = createFileRoute("/")({
  validateSearch: (
    search: Record<string, unknown>,
  ): {
    event?: string | undefined;
    service?: string | undefined;
    note?: string | undefined;
    act?: string | undefined;
    category?: string | undefined;
    request?: "act" | "business" | "event" | undefined;
    choice?: "help" | "surprise" | undefined;
  } => ({
    event:
      typeof search["event"] === "string" && EVENT_TYPES.some((e) => e.id === search["event"])
        ? search["event"]
        : undefined,
    service:
      typeof search["service"] === "string" &&
      SERVICES_NEEDED.some((s) => s.id === search["service"])
        ? search["service"]
        : undefined,
    note: typeof search["note"] === "string" ? search["note"].slice(0, 200) : undefined,
    act: typeof search["act"] === "string" && findAct(search["act"]) ? search["act"] : undefined,
    category:
      typeof search["category"] === "string" && findActCategory(search["category"])
        ? search["category"]
        : undefined,
    request:
      search["request"] === "act" ||
      search["request"] === "business" ||
      search["request"] === "event"
        ? search["request"]
        : undefined,
    choice:
      search["choice"] === "help" || search["choice"] === "surprise"
        ? search["choice"]
        : undefined,
  }),
  staticData: { sitemap: siteIndexable },
  head: () =>
    pageHead(
      "/",
      "Sfeeracts & entertainment door heel Nederland | De Sfeermakers Zwolle",
      "De juiste sfeer voor jouw evenement met theatrale acts, straattheater en interactief entertainment op maat. Persoonlijk advies, vanuit Zwolle door heel Nederland.",
    ),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const [preset, setPreset] = useState<{
    events: string[];
    services: string[];
    notes: string;
    nonce: number;
    request?: "act" | "business" | "event";
    choice?: string;
  }>({ events: [], services: [], notes: "", nonce: 0 });
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!search.event && !search.act && !search.category && !search.request) return;
    setPreset((p) => ({
      events: search.event ? [search.event] : [],
      services: search.service ? [search.service] : [],
      notes: search.note ?? "",
      nonce: p.nonce + 1,
      request: search.request ?? "event",
      choice: search.choice ?? "",
      ...(search.act
        ? { choice: `act:${search.act}`, request: "act" as const }
        : search.category
          ? { choice: `category:${search.category}`, request: "act" as const }
          : {}),
    }));
    setOpen(true);
  }, [
    search.event,
    search.service,
    search.note,
    search.act,
    search.category,
    search.request,
    search.choice,
  ]);
  const openForm = useCallback((events: string[] = []) => {
    setPreset((p) => ({
      events,
      services: [],
      notes: "",
      nonce: p.nonce + 1,
      request: events.length ? "event" : "act",
      choice: events.length ? "" : "help",
    }));
    setOpen(true);
  }, []);
  const cta = () => openForm();
  const eventCta = () => {
    setPreset((p) => ({
      events: [],
      services: [],
      notes: "",
      nonce: p.nonce + 1,
      request: "event",
      choice: "",
    }));
    setOpen(true);
  };
  const selectCategory = (c: Category) => {
    setPreset((p) => ({
      events: c.preselect,
      services: c.servicePreset ?? [],
      notes: c.notePreset ?? "",
      nonce: p.nonce + 1,
      request: "event",
      choice: "",
    }));
    setOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Header onCta={cta} />
      <main>
        <Hero onCta={cta} />
        <HeroBenefits />
        <Services onSelect={selectCategory} onCta={eventCta} />
        <BusinessSpotlight />
        <ActsInAction />
        <Reviews />
        <ProcessSteps />
        <section id="aanvraag" className="scroll-mt-24 bg-gradient-to-b from-cream to-background py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <p className="eyebrow text-violet">Vrijblijvend aanvragen</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-primary sm:text-5xl">
              Vertel ons wat je zoekt
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Vraag in een minuut één sfeeract aan, of stel in vijf korte stappen jouw entertainment
              samen. We stemmen alles persoonlijk op maat af.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button variant="gold" size="xl" onClick={cta}>
                Vraag een sfeeract aan <ArrowRight />
              </Button>
              <Button variant="soft" size="xl" onClick={eventCta}>
                <Sparkles /> Stel jouw evenement samen
              </Button>
            </div>
          </div>
        </section>
        <CTASection onCta={cta} />
      </main>
      <Footer />
      <FloatingBalloon onOpen={cta} hidden={open} />
      <RequestModal open={open} onOpenChange={setOpen} preset={preset} />
    </div>
  );
}
