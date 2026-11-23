import { createFileRoute } from "@tanstack/react-router";
import { CarePage } from "@/components/site/ActPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/entertainment-zorginstellingen")({
  staticData: { sitemap: siteIndexable },
  head: () =>
    pageHead(
      "/entertainment-zorginstellingen",
      "Entertainment voor ouderen en zorginstellingen | De Sfeermakers",
      "Bespreek persoonlijke interactie, nostalgie en herkenbare muziek voor activiteitenmiddagen in verzorgingstehuizen. Sfeermaker denkt landelijk mee vanuit Zwolle.",
    ),
  component: CarePage,
});
