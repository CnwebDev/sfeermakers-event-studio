import { createFileRoute } from "@tanstack/react-router";
import { acts, actCategories } from "@/content/acts";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Sections";
import { ActCard, ActVideo } from "@/components/site/ActPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/acts-in-beeld")({
  staticData: { sitemap: siteIndexable },
  head: () =>
    pageHead(
      "/acts-in-beeld",
      "Acts in beeld: echte foto's en video's | De Sfeermakers",
      "Bekijk echte foto's en video's van de geselecteerde Stephan Wüst-acts. Ontdek personages, kostuums en entertainment via Sfeermaker, landelijk vanuit Zwolle.",
    ),
  component: MediaPage,
});
function MediaPage() {
  return (
    <>
      <Header solid />
      <main className="bg-cream pt-28 sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <p className="eyebrow text-violet">Echte personages, echte optredens</p>
          <h1 className="mt-3 text-4xl font-extrabold text-primary sm:text-6xl">Acts in beeld</h1>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
            Bekijk de kostuums, ontmoetingen en optredens van samenwerkingspartner Stephan Wüst.
            Vanuit Zwolle brengt Sfeermaker deze entertainmentmogelijkheden naar heel Nederland.
          </p>
          {actCategories.map((c) => {
            const items = acts.filter((a) => a.category === c.slug);
            if (!items.length) return null;
            return (
              <section key={c.slug} className="mt-14 border-t border-border pt-10">
                <h2 className="text-3xl font-bold text-primary">{c.name}</h2>
                {items.some((a) => a.video) && (
                  <div className="mt-6 grid gap-8 md:grid-cols-2">
                    {items
                      .filter((a) => a.video)
                      .map((a) => (
                        <article key={a.slug}>
                          <ActVideo act={a} />
                          <h3 className="mt-3 text-xl font-bold text-primary">{a.name} in actie</h3>
                        </article>
                      ))}
                  </div>
                )}
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((a) => (
                    <ActCard key={a.slug} act={a} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
