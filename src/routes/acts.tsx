import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Sections";
import { ActRequestButton, ManagedActCard } from "@/components/site/ActPages";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
import { useActCatalog } from "@/hooks/use-act-catalog";
import { filterActsByCategory, normalizeCategorySearch } from "@/lib/act-catalog";
import { fallbackActCatalog } from "@/content/act-catalog";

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
  const activeCategory = data.categories.some((item) => item.slug === category) ? category : undefined;
  const selectedActs = filterActsByCategory(data.acts, activeCategory);

  return (
    <>
      <Header solid />
      <main className="bg-cream pt-28 sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <p className="eyebrow text-violet">Vanuit Zwolle, door heel Nederland</p>
          <h1 className="mt-3 text-4xl font-extrabold text-primary sm:text-6xl">
            Ontdek onze acts
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
            <strong className="font-semibold text-primary">Ieder feest is anders. Daarom stemmen we alles persoonlijk op maat af.</strong>{" "}
            De acts en ideeën hieronder zijn voorbeelden ter inspiratie, geen vaste pakketten. Vertel ons
            over jouw gasten, wensen en gelegenheid; samen komen we tot de juiste sfeer voor jouw evenement.
          </p>
          <nav aria-label="Categorieën" className="my-8 flex flex-wrap gap-2">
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
            <ActRequestButton label="Help mij de juiste act kiezen" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
