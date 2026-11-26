import { createFileRoute, notFound } from "@tanstack/react-router";
import { findActCategory } from "@/content/acts";
import { actShareImages } from "@/content/act-share-images";
import { CategoryPage, ContentUnavailable } from "@/components/site/ActPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/diensten_/$category")({
  staticData: { sitemap: siteIndexable },
  beforeLoad: ({ params }) => {
    if (!findActCategory(params.category)) throw notFound();
  },
  head: ({ params }) => {
    const c = findActCategory(params.category);
    return c
      ? pageHead(
          `/diensten/${c.slug}`,
          `${c.title} | De Sfeermakers`,
          `${c.intro} Laat je inspireren: samen stemmen we de invulling op maat af op jouw evenement.`,
          { service: c.name, image: actShareImages[c.featured] },
        )
      : {
          meta: [
            { title: "Categorie niet gevonden | De Sfeermakers" },
            { name: "robots", content: "noindex, follow" },
          ],
        };
  },
  component: CategoryRoute,
  notFoundComponent: ContentUnavailable,
});
function CategoryRoute() {
  const { category } = Route.useParams();
  const c = findActCategory(category);
  return c ? <CategoryPage category={c} /> : <ContentUnavailable />;
}
