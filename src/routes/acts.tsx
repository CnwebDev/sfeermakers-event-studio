import { createFileRoute, Link } from "@tanstack/react-router";
import { acts, actCategories, findActCategory } from "@/content/acts";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Sections";
import { ActCard, ActRequestButton, IdeaCard } from "@/components/site/ActPages";
import { Button } from "@/components/ui/button";
import { actIdeas } from "@/content/act-ideas";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";

export const Route = createFileRoute("/acts")({
  staticData: { sitemap: siteIndexable },
  validateSearch: (
    search: Record<string, unknown>,
  ): { category?: string | undefined } => ({
    category:
      typeof search["category"] === "string" && findActCategory(search["category"])
        ? search["category"]
        : undefined,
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
  const selectedActs = acts.filter((act) => !category || act.category === category);
  const selectedIdeas = actIdeas.filter((idea) => !category || idea.category === category);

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
            <Button variant={!category ? "brand" : "soft"} asChild>
              <Link to="/acts" search={{}} resetScroll={false}>Alles</Link>
            </Button>
            {actCategories.map((c) => (
              <Button key={c.slug} variant={category === c.slug ? "brand" : "soft"} asChild>
                <Link to="/acts" search={{ category: c.slug }} resetScroll={false}>{c.name}</Link>
              </Button>
            ))}
          </nav>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ...selectedActs.map((act) => ({ name: act.name, act, idea: undefined })),
              ...selectedIdeas.map((idea) => ({ name: idea.title, act: undefined, idea })),
            ]
              .sort((x, y) => x.name.localeCompare(y.name, "nl"))
              .map(({ act, idea }) => act ? <ActCard key={act.slug} act={act} /> : idea && (
                <IdeaCard key={idea.title} idea={idea} />
              ))}
          </div>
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
