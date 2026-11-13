import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/over-ons")({
  staticData: { sitemap: siteIndexable },
  head: () => pageHead("/over-ons", "Over De Sfeermakers | Evenementen Zwolle", "Ontdek De Sfeermakers Evenementen: mogelijkheden voor gezellige feesten, aankleding en entertainment in Zwolle en omgeving."),
  component: AboutPage,
});
