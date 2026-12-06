import { describe, expect, it } from "vitest";
import {
  catalogCategoryNames,
  filterActsByCategory,
  normalizeCategorySearch,
  slugify,
  type CatalogAct,
  type CatalogCategory,
} from "@/lib/act-catalog";
import { fallbackActCatalog, fallbackActImage } from "@/content/act-catalog";

const categories: CatalogCategory[] = [
  { id: "1", slug: "straattheater", name: "Straattheater", sortOrder: 0 },
  { id: "2", slug: "bedrijfsentertainment", name: "Zakelijk", sortOrder: 1 },
  { id: "3", slug: "op-maat", name: "Op maat", sortOrder: 2 },
];
const multiCategoryAct: CatalogAct = {
  id: "act-1",
  slug: "test-act",
  name: "Testact",
  intro: "Beschrijving",
  imageUrl: "",
  imageAlt: "Testact",
  imageFit: "cover",
  categorySlugs: ["straattheater", "bedrijfsentertainment"],
};

describe("beheerde Sfeeracts-catalogus", () => {
  it("toont een act met twee categorieën onder beide filters en niet onder een derde", () => {
    expect(filterActsByCategory([multiCategoryAct], "straattheater")).toEqual([multiCategoryAct]);
    expect(filterActsByCategory([multiCategoryAct], "bedrijfsentertainment")).toEqual([multiCategoryAct]);
    expect(filterActsByCategory([multiCategoryAct], "op-maat")).toEqual([]);
    expect(filterActsByCategory([multiCategoryAct])).toEqual([multiCategoryAct]);
  });

  it("toont de gekoppelde hoofdcategorieën als gewone tekst in de bestaande volgorde", () => {
    expect(catalogCategoryNames(multiCategoryAct, categories)).toEqual(["Straattheater", "Zakelijk"]);
  });

  it("accepteert ook nieuwe beheerde categorie-slugs in de filter-URL", () => {
    expect(normalizeCategorySearch("een-nieuwe-categorie")).toBe("een-nieuwe-categorie");
    expect(normalizeCategorySearch("../admin")).toBeUndefined();
    expect(normalizeCategorySearch(42)).toBeUndefined();
  });

  it("maakt stabiele slugs voor nieuwe categorieën en acts", () => {
    expect(slugify("Seizoens- & thema-acts")).toBe("seizoens-thema-acts");
  });

  it("behoudt alle dertig bestaande kaarten en hun lokale afbeeldingen als terugval", () => {
    expect(fallbackActCatalog.categories).toHaveLength(6);
    expect(fallbackActCatalog.acts).toHaveLength(30);
    expect(fallbackActCatalog.acts.every((act) => act.categorySlugs.length > 0)).toBe(true);
    expect(fallbackActImage("de-tijdmachine")?.url).toBeTruthy();
    expect(fallbackActImage("clochard")?.fit).toBe("contain");
  });
});
