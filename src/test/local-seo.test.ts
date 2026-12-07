import { describe, it, expect } from "vitest";
import { indexingAllowed, siteIndexable, siteConfig } from "@/lib/site-config";
import { CATEGORIES } from "@/components/site/data";
import { projects, verifiedReviews } from "@/content/publication";
import { sitemapXML, sitemapStaticPaths } from "@/lib/sitemap";
import { createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routeTree } from "@/routeTree.gen";
describe("Local website rules", () => {
  it("never enables indexing for the current demo", () => { expect(indexingAllowed("https://sfeermaker.launchsite.nl", true)).toBe(false); });
  it("requires explicit approval and a real production origin", () => { expect(indexingAllowed("https://bedrijf.nl", false)).toBe(false); expect(indexingAllowed("https://bedrijf.nl", true)).toBe(true); expect(indexingAllowed("https://example.lovable.app", true)).toBe(false); });
  it("retains entertainment occasions without bouncy castle rental", () => { expect(CATEGORIES).toHaveLength(8); expect(CATEGORIES.map(c => c.title)).not.toContain("Springkussens"); });
  it("retains the homepage, acts and company destinations", () => { const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } }); for (const path of ["/", "/acts", "/laat-je-verrassen", "/over-ons", "/contact", "/zakelijk-samenwerken"]) expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path); });
  it("removes service pages, act detail pages and Acts in beeld", () => { const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } }); for (const path of ["/diensten", "/diensten/straattheater", "/kinderfeestje-organiseren-zwolle", "/buurtfeest-organiseren-zwolle", "/feestverhuur-zwolle", "/springkussens-huren-zwolle", "/entertainment-zorginstellingen", "/acts-in-beeld", "/acts/kerstfiets", "/acts/allesverkoper-kees-kniep"]) expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(path); });
  it("does not publish fictional reviews or projects", () => { expect(verifiedReviews).toEqual([]); expect(projects).toEqual([]); });
  it("shows the owner-confirmed phone number", () => { expect(siteConfig.contact.phoneVerified).toBe(true); expect(siteConfig.contact.phone).toBe("030 890 8694"); expect(siteConfig.contact.phoneHref).toBe("tel:0308908694"); });
  it("excludes demo pages from sitemap and omits invented lastmod", () => { const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } }); if (!siteIndexable) expect(sitemapStaticPaths(router)).toEqual([]); const xml = sitemapXML("https://bedrijf.nl", [{ path: "/acts" }]); expect(xml).toContain("https://bedrijf.nl/acts"); expect(xml).not.toContain("lastmod"); });
});
