import { CATEGORIES, type Category } from "@/components/site/data";
import { resolveIcon } from "@/components/site/icon-registry";

const originalTitles: Record<string, string> = {
  bruiloften: "Bruiloften", "feesten-partijen": "Feesten & partijen", bedrijfsevenementen: "Bedrijfsevenementen",
  "foodtruck-events": "Foodtruck-events", "festivals-straattheater": "Festivals & straattheater",
  maatwerk: "Maatwerk & bijzondere evenementen", "goochelaar-kinderfeest": "Goochelaar op een kinderfeest", kinderclown: "Kinderclown",
};
export function homepageFallbackImage(slug: string) {
  return CATEGORIES.find(card => card.title === originalTitles[slug])?.image ?? "";
}
export type HomepageCardRow = {
  id: string; slug: string; title: string; description: string; image_url: string; image_alt: string; icon: string;
};
export function homepageCard(row: HomepageCardRow, imageUrl: string): Category {
  return { title: row.title, text: row.description, image: imageUrl || homepageFallbackImage(row.slug), imageAlt: row.image_alt || row.title, icon: resolveIcon(row.icon), preselect: [] };
}

/** Homepage cards always start an unfilled wizard, never an act or occasion preset. */
export function blankHomepageRequest(nonce: number) {
  return { events: [], services: [], notes: "", choice: "", request: "event" as const, reset: true, nonce };
}