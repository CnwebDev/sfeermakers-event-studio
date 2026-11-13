export const siteConfig = {
  name: "De Sfeermakers Evenementen",
  demoOrigin: "https://sfeermaker.launchsite.nl",
  // Set both variables only after the owner approves the production content.
  productionOrigin: import.meta.env['VITE_SITE_URL'] || "",
  indexingApproved: import.meta.env['VITE_SITE_INDEXABLE'] === "true",
  area: "Zwolle en omgeving",
  contact: {
    // Retained from the previous footer; verify before showing publicly.
    phone: "080 348984",
    phoneHref: "tel:080348984",
    phoneVerified: false,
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
    return url.protocol === "https:" && !url.username && !url.password && url.pathname === "/" && !url.search && !url.hash && url.origin !== siteConfig.demoOrigin && !url.hostname.endsWith("lovable.app") && url.hostname !== "localhost";
  } catch { return false; }
}
export const siteIndexable = indexingAllowed(siteConfig.productionOrigin, siteConfig.indexingApproved);
export const siteOrigin = siteIndexable ? new URL(siteConfig.productionOrigin).origin : siteConfig.demoOrigin;
