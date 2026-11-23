import { siteConfig, siteIndexable, siteOrigin } from "./site-config";

export function pageHead(
  path: string,
  title: string,
  description: string,
  options?: { service?: string; breadcrumb?: string; image?: string | undefined },
) {
  const url = new URL(path, siteOrigin).href;
  const schemas: Record<string, unknown>[] = [];
  if (path === "/")
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteOrigin}/#organization`,
      name: siteConfig.name,
      url: siteOrigin,
    });
  if (options?.service)
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: options.service,
      url,
      areaServed: { "@type": "Country", name: "Nederland" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        "@id": `${siteOrigin}/#organization`,
      },
    });
  if (options?.breadcrumb)
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteOrigin}/` },
        { "@type": "ListItem", position: 2, name: "Diensten", item: `${siteOrigin}/diensten` },
        { "@type": "ListItem", position: 3, name: options.breadcrumb, item: url },
      ],
    });
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: siteIndexable ? "index, follow" : "noindex, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:locale", content: "nl_NL" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(options?.image?.startsWith("https://")
        ? [
            { property: "og:image", content: options.image },
            { name: "twitter:image", content: options.image },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: schemas.map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    })),
  };
}
