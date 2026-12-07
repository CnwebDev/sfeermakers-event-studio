import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Sections";
import { ManagedActCard } from "@/components/site/ActPages";
import { ContentHero } from "@/components/site/ContentPages";
import { RequestModal, type RequestPreset } from "@/components/site/RequestModal";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
import { useActCatalog } from "@/hooks/use-act-catalog";
import { filterActsByCategory, normalizeCategorySearch } from "@/lib/act-catalog";
import { fallbackActCatalog } from "@/content/act-catalog";
import theatricalStreet from "@/assets/theatrical-street.jpg";

export const Route = createFileRoute("/acts")({
  staticData: { sitemap: siteIndexable },
  validateSearch: (search: Record<string, unknown>): { category?: string | undefined } => ({
    category: normalizeCategorySearch(search["category"]),
  }),
  head: () =>
    pageHead(
      "/acts",
      "Sfeeracts en entertainment boeken | De Sfeermakers",
      "Ontdek sfeeracts, straattheater en typetjes als inspiratie voor jouw evenement. Ieder feest is anders: samen stemmen we het entertainment persoonlijk op maat af.",
    ),
  component: ActsOverview,
});

function ActsOverview() {
  const { category } = Route.useSearch();
  const { data = fallbackActCatalog } = useActCatalog();
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestPreset, setRequestPreset] = useState<RequestPreset>({
    events: [],
    services: [],
    notes: "",
    nonce: 0,
    request: "act",
    choice: "help",
  });
  const activeCategory = data.categories.some((item) => item.slug === category) ? category : undefined;
  const selectedActs = filterActsByCategory(data.acts, activeCategory);

  const openRequest = () => {
    setRequestPreset((current) => ({ ...current, nonce: current.nonce + 1 }));
    setRequestOpen(true);
    window.__lovableEvents?.track?.("project.act_request_clicked", {
      selection: "help",
      kind: "help",
    });
  };

  return (
    <>
      <Header solid />
      <main>
        <ContentHero
          title="Ontdek onze sfeeracts"
          intro="Laat je inspireren door straattheater, typetjes en interactief entertainment. Vertel ons jouw wensen; samen maken we er een persoonlijke invulling van."
          image={theatricalStreet}
          alt="Sfeerimpressie van een theatrale act in een gezellige Nederlandse winkelstraat"
          eyebrow="Sfeeracts en entertainment op maat"
          requestLabel="Help mij de juiste act kiezen"
          onRequest={openRequest}
        />
        <section className="bg-cream py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="mb-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              <strong className="font-semibold text-primary">Ieder feest is anders. Daarom stemmen we alles persoonlijk op maat af.</strong>{" "}
              De acts en ideeën hieronder zijn voorbeelden ter inspiratie, geen vaste pakketten.
            </p>
            <nav aria-label="Categorieën" className="mb-8 flex flex-wrap gap-2">
              <Button variant={!activeCategory ? "brand" : "soft"} asChild>
                <Link to="/acts" search={{}} resetScroll={false}>Alles</Link>
              </Button>
              {data.categories.map((item) => (
                <Button key={item.id} variant={activeCategory === item.slug ? "brand" : "soft"} asChild>
                  <Link to="/acts" search={{ category: item.slug }} resetScroll={false}>{item.name}</Link>
                </Button>
              ))}
            </nav>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[...selectedActs]
                .sort((a, b) => a.name.localeCompare(b.name, "nl"))
                .map((act) => (
                  <ManagedActCard key={act.id} act={act} categories={data.categories} />
                ))}
            </div>
            {!selectedActs.length && (
              <p className="rounded-lg bg-card p-6 text-center text-muted-foreground">
                Er zijn nog geen zichtbare acts in deze categorie.
              </p>
            )}
            <p className="mt-6 text-xs text-muted-foreground">Sfeerbeelden bij de ideeën zijn illustratief.</p>
            <div className="mt-12 text-center">
              <Button variant="gold" size="xl" onClick={openRequest}>
                Help mij de juiste act kiezen <ArrowRight />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <RequestModal open={requestOpen} onOpenChange={setRequestOpen} preset={requestPreset} />
    </>
  );
}
