import { describe, it, expect } from "vitest";
import { indexingAllowed, siteIndexable, siteConfig } from "@/lib/site-config";
import { localServices } from "@/content/local-services";
import { EVENT_TYPES, SERVICES_NEEDED, CATEGORIES } from "@/components/site/data";
import { projects, verifiedReviews } from "@/content/publication";
import { sitemapXML, sitemapStaticPaths } from "@/lib/sitemap";
import { createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routeTree } from "@/routeTree.gen";
describe("Local website rules", () => {
  it("never enables indexing for the current demo", () => { expect(indexingAllowed("https://sfeermaker.launchsite.nl", true)).toBe(false); });
  it("requires explicit approval and a real production origin", () => { expect(indexingAllowed("https://bedrijf.nl", false)).toBe(false); expect(indexingAllowed("https://bedrijf.nl", true)).toBe(true); expect(indexingAllowed("https://example.lovable.app", true)).toBe(false); });
  it("retains entertainment occasions without bouncy castle rental", () => { expect(CATEGORIES).toHaveLength(8); expect(CATEGORIES.map(c => c.title)).not.toContain("Springkussens"); });
  it("presets use only the existing form taxonomy", () => { for (const page of localServices) { expect(EVENT_TYPES.some(e => e.id === page.event)).toBe(true); if (page.service) expect(SERVICES_NEEDED.some(s => s.id === page.service)).toBe(true); } });
  it("retains the relevant public destinations", () => { const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } }); for (const path of ["/over-ons", "/contact", ...localServices.map(p => p.path)]) expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path); });
  it("does not publish fictional reviews or projects", () => { expect(verifiedReviews).toEqual([]); expect(projects).toEqual([]); });
  it("shows the owner-confirmed phone number", () => { expect(siteConfig.contact.phoneVerified).toBe(true); expect(siteConfig.contact.phone).toBe("030 890 8694"); expect(siteConfig.contact.phoneHref).toBe("tel:0308908694"); });
  it("excludes demo pages from sitemap and omits invented lastmod", () => { const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } }); if (!siteIndexable) expect(sitemapStaticPaths(router)).toEqual([]); const xml = sitemapXML("https://bedrijf.nl", [{ path: "/diensten" }]); expect(xml).toContain("https://bedrijf.nl/diensten"); expect(xml).not.toContain("lastmod"); });
});
