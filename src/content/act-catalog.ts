import { actIdeas } from "@/content/act-ideas";
import { actCategories, acts } from "@/content/acts";
import { slugify, type ActCatalog } from "@/lib/act-catalog";

/** Vaste terugval voor het geval de beheerde catalogus tijdelijk niet bereikbaar is. */
export const fallbackActCatalog: ActCatalog = {
  categories: actCategories.map((category) => ({
    id: `fallback-category:${category.slug}`,
    slug: category.slug,
    name: category.name,
    sortOrder: actCategories.indexOf(category),
  })),
  acts: [
    ...acts.map((act, index) => ({
      id: `fallback-act:${act.slug}`,
      slug: act.slug,
      name: act.name,
      intro: act.intro,
      imageUrl: act.images[0]?.url ?? "",
      imageAlt: act.images[0]?.alt ?? act.name,
      imageFit: "contain" as const,
      categorySlugs: [act.category],
      sortOrder: index,
    })),
    ...actIdeas.map((idea, index) => {
      const slug = slugify(idea.title);
      return {
        id: `fallback-act:${slug}`,
        slug,
        name: idea.title,
        intro: idea.text,
        imageUrl: idea.image,
        imageAlt: `Sfeerbeeld bij ${idea.title}`,
        imageFit: "cover" as const,
        categorySlugs: [idea.category],
        sortOrder: acts.length + index,
      };
    }),
  ].map(({ sortOrder: _sortOrder, ...act }) => act),
};

export const fallbackActImage = (slug: string) => {
  const act = fallbackActCatalog.acts.find((item) => item.slug === slug);
  return act ? { url: act.imageUrl, alt: act.imageAlt, fit: act.imageFit } : undefined;
};
