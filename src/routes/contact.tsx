import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/contact")({
  staticData: { sitemap: siteIndexable },
  head: () =>
    pageHead(
      "/contact",
      "Entertainment aanvragen & contact | De Sfeermakers Zwolle",
      "Vraag een sfeeract of entertainment aan bij Sfeermaker. Hoofdkantoor Zwolle, actief door heel Nederland. Bel 030 890 8694 of verzamel je wensen online.",
    ),
  component: ContactPage,
});
