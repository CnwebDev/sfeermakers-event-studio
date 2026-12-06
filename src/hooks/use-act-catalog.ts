import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { fallbackActCatalog, fallbackActImage } from "@/content/act-catalog";
import type { ActCatalog, CatalogAct } from "@/lib/act-catalog";
import { getPublicActImages } from "@/lib/homepage-images.functions";

export const actCatalogQueryKey = ["act-catalog", "public"] as const;

async function fetchActCatalog(): Promise<ActCatalog> {
  const [categoryResult, actResult] = await Promise.all([
    supabase
      .from("act_categories")
      .select("id, slug, name, sort_order")
      .eq("active", true)
      .order("sort_order"),
    supabase
      .from("acts")
      .select("id, slug, name, intro, image_url, image_alt, image_fit, act_category_links(category_id)")
      .eq("active", true)
      .order("sort_order"),
  ]);
  if (categoryResult.error) throw categoryResult.error;
  if (actResult.error) throw actResult.error;
  const publications = actResult.data.some(act => act.image_url.startsWith("storage:")) ? await getPublicActImages() : [];
  const images = new Map(publications.map(item => [item.id, item.url]));

  const categories = (categoryResult.data ?? []).map((category) => ({
    id: category.id,
    slug: category.slug,
    name: category.name,
    sortOrder: category.sort_order,
  }));
  const categoryById = new Map(categories.map((category) => [category.id, category.slug]));
  const acts: CatalogAct[] = (actResult.data ?? []).map((act) => {
    const fallback = fallbackActImage(act.slug);
    return {
      id: act.id,
      slug: act.slug,
      name: act.name,
      intro: act.intro,
      imageUrl: (act.image_url.startsWith("storage:") ? images.get(act.id) : act.image_url) || fallback?.url || "",
      imageAlt: act.image_alt || fallback?.alt || act.name,
      imageFit: act.image_fit === "contain" ? "contain" : "cover",
      categorySlugs: act.act_category_links
        .map((link) => categoryById.get(link.category_id))
        .filter((slug): slug is string => Boolean(slug)),
    };
  });
  return { categories, acts };
}

/** Beheerde acts en categorieën, met de bestaande catalogus als terugval bij een laadfout. */
export function useActCatalog() {
  return useQuery({
    queryKey: actCatalogQueryKey,
    queryFn: async () => {
      try {
        return await fetchActCatalog();
      } catch {
        return fallbackActCatalog;
      }
    },
    placeholderData: fallbackActCatalog,
    staleTime: 60_000,
    refetchInterval: 30 * 60_000,
  });
}
