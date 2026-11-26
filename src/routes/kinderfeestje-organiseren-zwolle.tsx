import { createFileRoute } from "@tanstack/react-router";
import { LocalServicePage } from "@/components/site/ContentPages";
import { localServices } from "@/content/local-services";
import { pageHead } from "@/lib/seo";
import { siteIndexable } from "@/lib/site-config";
const page = localServices[0];
export const Route = createFileRoute("/kinderfeestje-organiseren-zwolle")({
  staticData: { sitemap: siteIndexable },
  head: () => pageHead(page.path, page.seoTitle, page.description, { service: page.title, breadcrumb: page.label }),
  component: ServicePage,
});
function ServicePage() { return <LocalServicePage page={page} />; }
