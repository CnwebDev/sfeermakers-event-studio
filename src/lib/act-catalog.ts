export type CatalogCategory = {
  id: string;
  slug: string;
  name: string;
  sortOrder: number;
};

export type CatalogAct = {
  id: string;
  slug: string;
  name: string;
  intro: string;
  imageUrl: string;
  imageAlt: string;
  imageFit: "cover" | "contain";
  categorySlugs: string[];
};

export type ActCatalog = {
  categories: CatalogCategory[];
  acts: CatalogAct[];
};

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const normalizeCategorySearch = (value: unknown) =>
  typeof value === "string" && value.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
    ? value
    : undefined;

export const filterActsByCategory = (items: CatalogAct[], category?: string) =>
  category ? items.filter((item) => item.categorySlugs.includes(category)) : items;

export const catalogCategoryNames = (act: CatalogAct, categories: CatalogCategory[]) =>
  categories.filter((category) => act.categorySlugs.includes(category.slug)).map((category) => category.name);
