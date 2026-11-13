import { createFileRoute, notFound } from "@tanstack/react-router";
import { projects } from "@/content/publication";
import { ProjectGallery } from "@/components/site/Projects";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/projecten")({
  staticData: { sitemap: false },
  beforeLoad: () => { if (!projects.some(p => p.publicationApproved)) throw notFound(); },
  head: () => ({ ...pageHead("/projecten", "Feesten en evenementen in beeld | De Sfeermakers", "Bekijk goedgekeurde feesten en evenementen van De Sfeermakers."), meta: [...pageHead("/projecten", "Feesten en evenementen in beeld | De Sfeermakers", "Bekijk goedgekeurde feesten en evenementen van De Sfeermakers.").meta, { name: "robots", content: "noindex, follow" }] }),
  component: ProjectsPage,
});
function ProjectsPage() { return <><Header solid /><main className="bg-cream pb-20 pt-32"><div className="mx-auto max-w-7xl px-4"><h1 className="mb-10 text-4xl font-bold text-primary">Feesten en evenementen in beeld</h1><ProjectGallery entries={projects} /></div></main><Footer /></>; }
