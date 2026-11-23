export const siteConfig = {
  name: "De Sfeermakers Evenementen",
  demoOrigin: "https://sfeermaker.launchsite.nl",
  // Set both variables only after the owner approves the production content.
  productionOrigin: import.meta.env["VITE_SITE_URL"] || "",
  indexingApproved: import.meta.env["VITE_SITE_INDEXABLE"] === "true",
  area: "Nederland",
  headquarters: "Zwolle",
  socialLinks: [] as { label: string; url: string }[],
  contact: {
    // Owner-confirmed on 2026-11-19.
    phone: "030 890 8694",
    phoneHref: "tel:0308908694",
    phoneVerified: true,
    website: "https://www.desfeermakers-evenementen.nl",
    websiteVerified: false,
    email: "",
    address: "",
  },
};

export function indexingAllowed(origin: string, approved: boolean) {
  if (!approved || !origin) return false;
  try {
    const url = new URL(origin);
    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash &&
      url.origin !== siteConfig.demoOrigin &&
      !url.hostname.endsWith("lovable.app") &&
      url.hostname !== "localhost"
    );
  } catch {
    return false;
  }
}
export const siteIndexable = indexingAllowed(
  siteConfig.productionOrigin,
  siteConfig.indexingApproved,
);
export const siteOrigin = siteIndexable
  ? new URL(siteConfig.productionOrigin).origin
  : siteConfig.demoOrigin;
