import { createFileRoute, Link } from "@tanstack/react-router";
import { acts, actCategories, findActCategory } from "@/content/acts";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Sections";
import { ActCard, ActRequestButton } from "@/components/site/ActPages";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/acts")({
  staticData: { sitemap: siteIndexable },
  validateSearch: (search: Record<string, unknown>): { category?: string | undefined } => ({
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
  const selected = acts.filter((a) => !category || a.category === category);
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
            De acts hieronder zijn voorbeelden ter inspiratie, geen vaste pakketten. Vertel ons
            over jouw gasten, wensen en gelegenheid; samen komen we tot de juiste sfeer voor jouw evenement.
          </p>
          <nav aria-label="Actcategorieën" className="my-8 flex flex-wrap gap-2">
            <Button variant={!category ? "brand" : "soft"} asChild>
              <Link to="/acts" search={{}}>
                Alle acts
              </Link>
            </Button>
            {actCategories
              .filter((c) => acts.some((a) => a.category === c.slug))
              .map((c) => (
                <Button key={c.slug} variant={category === c.slug ? "brand" : "soft"} asChild>
                  <Link to="/acts" search={{ category: c.slug }}>
                    {c.name}
                  </Link>
                </Button>
              ))}
          </nav>
          {selected.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {selected.map((a) => (
                <ActCard key={a.slug} act={a} />
              ))}
            </div>
          ) : (
            <p className="py-8 text-muted-foreground">
              Voor deze categorie bespreken we graag jouw wensen.
            </p>
          )}
          <div className="mt-12 text-center">
            <ActRequestButton label="Help mij de juiste act kiezen" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
