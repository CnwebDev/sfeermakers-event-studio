import { LocalSection } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState, useEffect } from "react";
import { type Category, EVENT_TYPES, SERVICES_NEEDED } from "@/components/site/data";
import { Reviews } from "@/components/site/Reviews";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { CTASection, Features, Footer, Gallery, ProcessSteps, Services } from "@/components/site/Sections";
import { MultiStepForm } from "@/components/site/MultiStepForm";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { event?: string | undefined; service?: string | undefined; note?: string | undefined } => ({
    event: typeof search["event"] === "string" && EVENT_TYPES.some((e) => e.id === search["event"]) ? search["event"] : undefined,
    service: typeof search["service"] === "string" && SERVICES_NEEDED.some((s) => s.id === search["service"]) ? search["service"] : undefined,
    note: typeof search["note"] === "string" ? search["note"].slice(0, 200) : undefined,
  }),
  staticData: { sitemap: siteIndexable },
  head: () => pageHead("/", "Evenementenverhuur & Feesten Zwolle | De Sfeermakers", "Evenementen en feestverhuur in Zwolle en omgeving: tenten, catering, muziek en kinderentertainment voor jouw kinderfeestje, buurtfeest of bedrijfsfeest."),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const [preset, setPreset] = useState({ events: [] as string[], services: [] as string[], notes: "", nonce: 0 });
  useEffect(() => {
    if (!search.event) return;
    setPreset((p) => ({ events: [search.event ?? ""], services: search.service ? [search.service] : [], notes: search.note ?? "", nonce: p.nonce + 1 }));
    document.getElementById("aanvraag")?.scrollIntoView({ behavior: "smooth" });
  }, [search.event, search.service, search.note]);
  const openForm = useCallback((events: string[] = []) => {
    if (events.length) setPreset((p) => ({ events, services: [], notes: "", nonce: p.nonce + 1 }));
    document.getElementById("aanvraag")?.scrollIntoView({ behavior: "smooth" });
  }, []);
  const cta = () => openForm();
  const selectCategory = (c: Category) => {
    setPreset((p) => ({ events: c.preselect, services: c.servicePreset ?? [], notes: c.notePreset ?? "", nonce: p.nonce + 1 }));
    document.getElementById("aanvraag")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Header onCta={cta} />
      <main>
        <Hero onCta={cta} />
        <ProcessSteps />
        <Services onSelect={selectCategory} onCta={cta} />
        <Gallery onCta={cta} />
        <Reviews />
        <MultiStepForm preset={preset} />
        <CTASection onCta={cta} />
        <LocalSection />
        <Features onCta={cta} />
      </main>
      <Footer />
    </div>
  );
}
