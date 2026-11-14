import { describe, expect, it } from "vitest";
import { BUDGETS, CATEGORIES, EVENT_TYPES, SERVICES_NEEDED } from "@/components/site/data";

describe("new entertainment requests", () => {
  it("extends the six existing categories to nine", () => {
    expect(CATEGORIES).toHaveLength(9);
  });
  it.each([
    ["Goochelaar op een kinderfeest", "Ik heb interesse in een goochelaar op een kinderfeest.", "kinderen"],
    ["Kinderclown", "Ik heb interesse in een kinderclown.", "kinderen"],
    ["Springkussens", "Ik heb interesse in springkussens.", "springkussen"],
  ])("keeps the requested %s in the form preset", (title, notes, service) => {
    const category = CATEGORIES.find((c) => c.title === title);
    expect(category?.preselect).toEqual(["verjaardag"]);
    expect(category?.servicePreset).toEqual([service]);
    expect(category?.notePreset).toBe(notes);
  });
  it("offers buurtfeest as event type", () => { expect(EVENT_TYPES.some((e) => e.id === "buurtfeest")).toBe(true); });
  it("offers kinderfeest as event type", () => { expect(EVENT_TYPES.some((e) => e.id === "kinderfeest")).toBe(true); });
  it("has no duplicate advice option", () => { expect(SERVICES_NEEDED.some((s) => s.id === "advies")).toBe(false); });
  it("starts budgets at Tot €250", () => { expect(BUDGETS[0]).toBe("Tot €250"); });
});
