import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { siteIndexable, siteOrigin } from "@/lib/site-config";
export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: { handlers: { GET: async () => {
    const router = await getRouterInstance();
    const entries = siteIndexable ? sitemapStaticPaths(router).map(path => ({ path })) : [];
    return new Response(sitemapXML(siteOrigin, entries), { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=300", "X-Robots-Tag": "noindex" } });
  } } },
});
