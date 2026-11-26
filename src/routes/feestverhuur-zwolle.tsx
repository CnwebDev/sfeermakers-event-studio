import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/feestverhuur-zwolle")({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: "/diensten", replace: true }); },
  head: () => pageHead("/feestverhuur-zwolle", "Sfeeracts en entertainment | De Sfeermakers", "Ontdek sfeeracts en persoonlijk entertainment op maat bij De Sfeermakers."),
});
