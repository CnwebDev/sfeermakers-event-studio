import { createFileRoute, notFound } from "@tanstack/react-router";
import { findAct } from "@/content/acts";
import { actShareImages } from "@/content/act-share-images";
import { ActDetailPage, ContentUnavailable } from "@/components/site/ActPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/acts_/$slug")({
  staticData: { sitemap: siteIndexable },
  beforeLoad: ({ params }) => {
    if (!findAct(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const act = findAct(params.slug);
    return act
      ? pageHead(
          `/acts/${act.slug}`,
          `${act.name} aanvragen | De Sfeermakers`,
          `${act.intro} Ter inspiratie voor jouw feest: samen stemmen we deze sfeeract persoonlijk op maat af.`,
          { service: act.name, image: actShareImages[act.slug] },
        )
      : {
          meta: [
            { title: "Act niet gevonden | De Sfeermakers" },
            { name: "robots", content: "noindex, follow" },
          ],
        };
  },
  component: ActRoute,
  notFoundComponent: ContentUnavailable,
});
function ActRoute() {
  const { slug } = Route.useParams();
  const act = findAct(slug);
  return act ? <ActDetailPage act={act} /> : <ContentUnavailable />;
}
