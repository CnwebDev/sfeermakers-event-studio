import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/over-ons")({
  staticData: { sitemap: siteIndexable },
  head: () =>
    pageHead(
      "/over-ons",
      "Over De Sfeermakers | Entertainment vanuit Zwolle",
      "Sfeermaker brengt theatrale sfeeracts, persoonlijke aandacht en entertainment op maat naar jong en oud. Hoofdkantoor Zwolle, landelijk actief.",
    ),
  component: AboutPage,
});
