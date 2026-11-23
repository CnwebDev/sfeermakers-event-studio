import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState, useEffect } from "react";
import { type Category, EVENT_TYPES, SERVICES_NEEDED } from "@/components/site/data";
import { Reviews } from "@/components/site/Reviews";
import { Header } from "@/components/site/Header";
import { Hero, HeroBenefits } from "@/components/site/Hero";
import { CTASection, Footer, ProcessSteps, Services } from "@/components/site/Sections";
import { MultiStepForm } from "@/components/site/MultiStepForm";
import { AtmosphereActs, AudienceSection, ActsInAction } from "@/components/site/ActPages";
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
  }),
  staticData: { sitemap: siteIndexable },
  head: () =>
    pageHead(
      "/",
      "Sfeeracts & entertainment door heel Nederland | De Sfeermakers Zwolle",
      "Bijzondere acts, straattheater, steltenacts en interactief entertainment voor particuliere en zakelijke evenementen. Vanuit Zwolle, door heel Nederland.",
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
  useEffect(() => {
    if (!search.event && !search.act && !search.category && !search.request) return;
    setPreset((p) => ({
      events: search.event ? [search.event] : [],
      services: search.service ? [search.service] : [],
      notes: search.note ?? "",
      nonce: p.nonce + 1,
      ...(search.request ? { request: search.request } : {}),
      ...(search.act
        ? { choice: `act:${search.act}`, request: "act" as const }
        : search.category
          ? { choice: `category:${search.category}`, request: "act" as const }
          : {}),
    }));
    document.getElementById("aanvraag")?.scrollIntoView({ behavior: "smooth" });
  }, [search.event, search.service, search.note, search.act, search.category, search.request]);
  const openForm = useCallback((events: string[] = []) => {
    setPreset((p) => ({
      events,
      services: [],
      notes: "",
      nonce: p.nonce + 1,
      ...(events.length ? {} : { request: "act" as const }),
    }));
    document.getElementById("aanvraag")?.scrollIntoView({ behavior: "smooth" });
  }, []);
  const cta = () => openForm();
  const eventCta = () => {
    setPreset((p) => ({
      events: [],
      services: [],
      notes: "",
      nonce: p.nonce + 1,
      request: "event",
    }));
    document.getElementById("aanvraag")?.scrollIntoView({ behavior: "smooth" });
  };
  const selectCategory = (c: Category) => {
    setPreset((p) => ({
      events: c.preselect,
      services: c.servicePreset ?? [],
      notes: c.notePreset ?? "",
      nonce: p.nonce + 1,
    }));
    document.getElementById("aanvraag")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Header onCta={cta} />
      <main>
        <Hero onCta={eventCta} />
        <HeroBenefits />
        <AtmosphereActs />
        <AudienceSection />
        <ActsInAction />
        <Services onSelect={selectCategory} onCta={eventCta} />
        <Reviews />
        <ProcessSteps />
        <MultiStepForm preset={preset} />
        <CTASection onCta={cta} />
      </main>
      <Footer />
    </div>
  );
}
