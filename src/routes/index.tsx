import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { CTASection, Features, Footer, Gallery, ProcessSteps, Services } from "@/components/site/Sections";
import { MultiStepForm } from "@/components/site/MultiStepForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "De Sfeermakers Evenementen | Jouw evenement. Onze magie." },
      { name: "description", content: "Tenten, inrichting, catering, muziek en complete organisatie voor bruiloften, feesten en bedrijfsevenementen door heel Nederland." },
      { property: "og:title", content: "De Sfeermakers Evenementen | Jouw evenement. Onze magie." },
      { property: "og:description", content: "Stel vrijblijvend jouw evenement samen: van intiem tuinfeest tot groots bedrijfsevenement." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [preset, setPreset] = useState({ events: [] as string[], nonce: 0 });
  const openForm = useCallback((events: string[] = []) => {
    if (events.length) setPreset((p) => ({ events, nonce: p.nonce + 1 }));
    document.getElementById("aanvraag")?.scrollIntoView({ behavior: "smooth" });
  }, []);
  const cta = () => openForm();

  return (
    <div className="min-h-screen">
      <Header onCta={cta} />
      <main>
        <Hero onCta={cta} />
        <Services onSelect={openForm} onCta={cta} />
        <Features onCta={cta} />
        <Gallery onCta={cta} />
        <ProcessSteps />
        <MultiStepForm preset={preset} />
        <CTASection onCta={cta} />
      </main>
      <Footer />
    </div>
  );
}
