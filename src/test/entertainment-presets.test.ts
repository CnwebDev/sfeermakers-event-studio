import { describe, expect, it } from "vitest";
import { CATEGORIES } from "@/components/site/data";

describe("new entertainment requests", () => {
  it("extends the six existing categories to nine", () => {
    expect(CATEGORIES).toHaveLength(9);
  });
  it.each([
    ["Goochelaar op een kinderfeest", "Ik heb interesse in een goochelaar op een kinderfeest."],
    ["Kinderclown", "Ik heb interesse in een kinderclown."],
    ["Springkussens", "Ik heb interesse in springkussens."],
  ])("keeps the requested %s in the form preset", (title, notes) => {
    const category = CATEGORIES.find((c) => c.title === title);
    expect(category?.preselect).toEqual(["verjaardag"]);
    expect(category?.servicePreset).toEqual(["kinderen"]);
    expect(category?.notePreset).toBe(notes);
  });
});