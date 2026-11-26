import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/springkussens-huren-zwolle")({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: "/acts", replace: true }); },
  head: () => pageHead("/springkussens-huren-zwolle", "Sfeeracts en entertainment | De Sfeermakers", "Ontdek sfeeracts en persoonlijk entertainment op maat bij De Sfeermakers."),
});
