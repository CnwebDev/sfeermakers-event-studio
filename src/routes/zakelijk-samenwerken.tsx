import { createFileRoute } from "@tanstack/react-router";
import { BusinessPage } from "@/components/site/ActPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/zakelijk-samenwerken")({
  staticData: { sitemap: siteIndexable },
  head: () =>
    pageHead(
      "/zakelijk-samenwerken",
      "Entertainmentpartner voor zakelijke evenementen | De Sfeermakers",
      "Sfeermaker als partner voor sfeeracts bij bedrijfsfeesten, winkelcentra, festivals en gemeentelijke evenementen. Eén aanspreekpunt, landelijk vanuit Zwolle.",
    ),
  component: BusinessPage,
});
