/** Only explicit, visible homepage publications may receive public image links. */
export function publicHomepageImagePaths(cards: { id: string; active: boolean; image_url: string }[]) {
  return cards.flatMap(card => {
    if (!card.active) return [];
    const path = card.image_url.startsWith("storage:") ? card.image_url.slice(8) : "";
    if (!/^cards\/[0-9a-f-]{36}\.(jpg|png|webp)$/.test(path)) return [];
    return [{ id: card.id, path }];
  });
}