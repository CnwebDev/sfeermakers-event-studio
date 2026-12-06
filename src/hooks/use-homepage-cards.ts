import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { CATEGORIES } from "@/components/site/data";
import { homepageCard } from "@/content/homepage-cards";
import { getPublicHomepageImages } from "@/lib/homepage-images.functions";

export const homepageCardsQueryKey = ["homepage-cards", "public"] as const;
export async function resolveHomepageImages(values: string[]): Promise<Map<string, string>> {
  const paths = [...new Set(values.filter(value => value.startsWith("storage:")).map(value => value.slice(8)))];
  const urls = new Map(values.filter(value => !value.startsWith("storage:")).map(value => [value, value]));
  if (paths.length) {
    const { data, error } = await supabase.storage.from("homepage-images").createSignedUrls(paths, 3600);
    if (error) throw error;
    for (const item of data ?? []) if (item.path && item.signedUrl) urls.set(`storage:${item.path}`, item.signedUrl);
  }
  return urls;
}
export function useHomepageCards() {
  return useQuery({
    queryKey: homepageCardsQueryKey,
    queryFn: async () => {
      const { data, error } = await supabase.from("homepage_cards").select("*").eq("active", true).order("sort_order").order("id");
      if (error) throw error;
      const publications = data.some(card => card.image_url.startsWith("storage:"))
        ? await getPublicHomepageImages() : [];
      const urls = new Map(publications.map(item => [item.id, item.url]));
      return data.map(card => homepageCard(card, card.image_url.startsWith("storage:") ? urls.get(card.id) ?? "" : card.image_url));
    },
    placeholderData: CATEGORIES,
    staleTime: 5 * 60_000,
    refetchInterval: 30 * 60_000,
  });
}