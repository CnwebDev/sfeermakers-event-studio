import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "@/components/admin/AdminPage";

export const Route = createFileRoute("/_authenticated/admin")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Beheer | De Sfeermakers" },
      { name: "description", content: "Beheer homepagekaarten, afbeeldingen, formulieropties, aanvragen, sfeeracts en feedback voor de bouwer van De Sfeermakers." },
      { property: "og:title", content: "Beheer | De Sfeermakers" },
      { property: "og:description", content: "Beheer homepagekaarten, afbeeldingen, formulieropties, aanvragen, sfeeracts en feedback voor de bouwer van De Sfeermakers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});
