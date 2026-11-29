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
  ): { category?: string | undefined; thema?: string | undefined } => ({
    thema:
      typeof search["thema"] === "string" && ideaThemes.some((t) => t.slug === search["thema"])
        ? search["thema"]
        : undefined,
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
  const { category, thema } = Route.useSearch();
  const ideas = actIdeas.filter((i) => !thema || i.theme === thema);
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
              <Link to="/acts" search={(p) => ({ ...p, category: undefined })} resetScroll={false}>
                Alle acts
              </Link>
            </Button>
            {actCategories
              .filter((c) => acts.some((a) => a.category === c.slug))
              .map((c) => (
                <Button key={c.slug} variant={category === c.slug ? "brand" : "soft"} asChild>
                  <Link to="/acts" search={(p) => ({ ...p, category: c.slug })} resetScroll={false}>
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
          <section aria-labelledby="ideeen" className="mt-16 border-t border-border pt-12">
            <p className="eyebrow text-violet">Inspiratie op maat</p>
            <h2 id="ideeen" className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
              20 ideeën om jouw feest bijzonder te maken
            </h2>
            <p className="mt-3 max-w-3xl text-muted-foreground">
              Geen vaste pakketten, maar ideeën om samen verder uit te werken. Kies een thema
              en vertel ons wat jou aanspreekt; wij stemmen het af op jouw gasten en gelegenheid.
            </p>
            <nav aria-label="Inspiratiethema's" className="my-6 flex flex-wrap gap-2">
              <Button variant={!thema ? "brand" : "soft"} asChild>
                <Link to="/acts" search={(p) => ({ ...p, thema: undefined })} resetScroll={false}>Alle ideeën</Link>
              </Button>
              {ideaThemes.map((t) => (
                <Button key={t.slug} variant={thema === t.slug ? "brand" : "soft"} asChild>
                  <Link to="/acts" search={(p) => ({ ...p, thema: t.slug })} resetScroll={false}>{t.name}</Link>
                </Button>
              ))}
            </nav>
            {ideaThemes
              .filter((t) => ideas.some((i) => i.theme === t.slug))
              .map((t) => (
                <div key={t.slug} className="mt-10">
                  <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                    <div>
                      <img src={t.image} alt={t.imageAlt} width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover shadow-sm" />
                      <h3 className="mt-4 text-2xl font-bold text-primary">{t.name}</h3>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {ideas.filter((i) => i.theme === t.slug).map((i) => (
                        <article key={i.title} className="min-w-0 rounded-lg border border-border bg-card p-5 shadow-sm">
                          <h4 className="text-lg font-bold text-primary">{i.title}</h4>
                          <p className="mt-2 text-sm text-muted-foreground">{i.text}</p>
                          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Geschikt voor">
                            {i.occasions.map((o) => (
                              <li key={o} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-primary">{o}</li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            <p className="mt-6 text-xs text-muted-foreground">Sfeerbeelden zijn illustratief.</p>
          </section>
          <div className="mt-12 text-center">
            <ActRequestButton label="Help mij de juiste act kiezen" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
