import { createFileRoute, Link } from "@tanstack/react-router";
import { acts, actCategories, findActCategory } from "@/content/acts";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Sections";
import { ActCard, ActRequestButton } from "@/components/site/ActPages";
import { Button } from "@/components/ui/button";
import { actIdeas, ideaThemes } from "@/content/act-ideas";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/acts")({
  staticData: { sitemap: siteIndexable },
  validateSearch: (
    search: Record<string, unknown>,
  ): { category?: string | undefined } => ({
    category:
      typeof search["category"] === "string" &&
      (findActCategory(search["category"]) || ideaThemes.some((t) => t.slug === search["category"]))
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
  const isTheme = ideaThemes.some((t) => t.slug === category);
  const selected = isTheme ? [] : acts.filter((a) => !category || a.category === category);
  const ideas = category && !isTheme ? [] : actIdeas.filter((i) => !category || i.theme === category);
  const filters = [
    ...actCategories.filter((c) => acts.some((a) => a.category === c.slug)).map((c) => ({ slug: c.slug, name: c.name })),
    ...ideaThemes.map((t) => ({ slug: t.slug, name: t.name })),
  ];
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
            {filters.map((c) => (
              <Button key={c.slug} variant={category === c.slug ? "brand" : "soft"} asChild>
                <Link to="/acts" search={{ category: c.slug }} resetScroll={false}>{c.name}</Link>
              </Button>
            ))}
          </nav>
          {selected.length || ideas.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ...selected.map((a) => ({ name: a.name, act: a, idea: undefined })),
                ...ideas.map((i) => ({ name: i.title, act: undefined, idea: i })),
              ]
                .sort((x, y) => x.name.localeCompare(y.name, "nl"))
                .map(({ act, idea: i }) => act ? <ActCard key={act.slug} act={act} /> : i && (
                <article key={i.title} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm">
                  <img src={i.image} alt={`Sfeerbeeld bij ${i.title}`} width={1024} height={768} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-bold text-primary">{i.title}</h2>
                    <p className="mt-2 text-sm text-muted-foreground">{i.text}</p>
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-3" aria-label="Geschikt voor">
                      {i.occasions.map((o) => (
                        <li key={o} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-primary">{o}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="py-8 text-muted-foreground">
              Voor deze categorie bespreken we graag jouw wensen.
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
