import { createServerFn, createServerOnlyFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { publicHomepageImagePaths } from "./homepage-image-access";

/** No caller-supplied paths: publish only images of currently visible cards. */
const loadPublicImages = createServerOnlyFn(async (source: "homepage_cards" | "acts") => {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  const url = process.env["SUPABASE_URL"];
  if (!key || !url) throw new Error("Afbeeldingen konden niet worden geladen.");
  const publicClient = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
  const { data: cards, error } = await publicClient.from(source)
    .select("id, active, image_url").eq("active", true);
  if (error) throw new Error("Afbeeldingen konden niet worden geladen.");
  const publications = publicHomepageImagePaths(cards);
  if (!publications.length) return [];
  // Elevated storage access is used only after the public read authorizes the exact publications.
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: signed, error: signingError } = await supabaseAdmin.storage.from("homepage-images")
    .createSignedUrls([...new Set(publications.map(item => item.path))], 3600);
  if (signingError) throw new Error("Afbeeldingen konden niet worden geladen.");
  const browserOrigin = import.meta.env["VITE_SUPABASE_URL"];
  return publications.flatMap(item => {
    const link = signed.find(image => image.path === item.path)?.signedUrl;
    if (!link) return [];
    const signedUrl = new URL(link);
    // The signing server may use a sandbox-local address, never expose it to browsers.
    return [{ id: item.id, url: `${browserOrigin}${signedUrl.pathname}${signedUrl.search}` }];
  });
});

export const getPublicHomepageImages = createServerFn({ method: "GET" }).handler(() => loadPublicImages("homepage_cards"));
export const getPublicActImages = createServerFn({ method: "GET" }).handler(() => loadPublicImages("acts"));