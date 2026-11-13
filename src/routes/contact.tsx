import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
export const Route = createFileRoute("/contact")({
  staticData: { sitemap: siteIndexable },
  head: () => pageHead("/contact", "Contact | De Sfeermakers Zwolle", "Contact met De Sfeermakers voor een feest in Zwolle en omgeving. Verzamel je wensen in het aanvraagformulier en lees hoe de demo werkt."),
  component: ContactPage,
});
