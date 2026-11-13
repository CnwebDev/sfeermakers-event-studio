import { ServiceLinkList } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer, IconBadge, ServiceCard } from "@/components/site/Sections";
import { CATEGORIES, FEATURES } from "@/components/site/data";
import { MiniBunting } from "@/components/site/Decorations";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/diensten")({
  staticData: { sitemap: siteIndexable },
  head: () => pageHead("/diensten", "Feestverhuur & Entertainment | De Sfeermakers", "Ontdek alle negen evenementcategorieën en mogelijkheden voor tenten, catering, muziek, goochelen, kinderclowns en springkussens in Zwolle en omgeving."),
  component: Diensten,
});

function Diensten() {
  return <>
    <Header solid />
    <main className="bg-cream pb-20 pt-32 sm:pt-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <MiniBunting />
          <p className="eyebrow mt-3 text-violet">De mogelijkheden</p>
          <h1 className="mt-3 text-4xl font-extrabold text-primary sm:text-6xl">Diensten</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Van een kinderfeestje tot een gezellige buurtborrel: ontdek wat bij jouw plannen past. Kies de sfeer en de onderdelen, wij denken graag met je mee.</p>
        </div>
        <div className="mb-10"><ServiceLinkList /></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {CATEGORIES.map((c) => <ServiceCard key={c.title} c={c} />)}
        </div>
      </div>
      <section className="mt-20 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-extrabold text-primary sm:text-4xl">De onderdelen van jouw feest</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => <li key={f.label} className="flex items-center gap-4 border-b border-border pb-5"><IconBadge icon={f.icon} tone="plum" /><span className="font-display font-semibold text-primary">{f.label}</span></li>)}
          </ul>
          <div className="mt-12 text-center"><Button variant="gold" size="xl" asChild><Link to="/" hash="aanvraag">Stel jouw evenement samen <ArrowRight /></Link></Button></div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}