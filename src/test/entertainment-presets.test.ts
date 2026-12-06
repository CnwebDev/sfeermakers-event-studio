import { describe, expect, it } from "vitest";
import { BUDGETS, CATEGORIES, EVENT_TYPES, SERVICES_NEEDED } from "@/components/site/data";

describe("new entertainment requests", () => {
  it("retains eight entertainment occasions without rental cards", () => {
    expect(CATEGORIES).toHaveLength(8);
  });
  it.each([
    ["Goochelaar", "Ik heb interesse in een goochelaar voor een volwassen gezelschap.", "interactie"],
    ["Clown", "Ik heb interesse in een clown voor een volwassen gezelschap.", "interactie"],
  ])("keeps the requested %s in the form preset", (title, notes, service) => {
    const category = CATEGORIES.find((c) => c.title === title);
    expect(category?.preselect).toEqual(["verjaardag"]);
    expect(category?.servicePreset).toEqual([service]);
    expect(category?.notePreset).toBe(notes);
  });
  it.each(["foodtrucks", "catering", "bar", "dj", "liveband", "geluid", "tent", "meubilair", "decoratie", "locatie", "fotografie", "springkussen", "kinderen", "spellen", "organisatie"])("does not offer the removed %s provision", (id) => {
    expect(SERVICES_NEEDED.map((service) => service.id)).not.toContain(id);
  });
  it("does not offer bouncy castle rental through occasion cards", () => {
    expect(CATEGORIES.some((category) => category.servicePreset?.includes("springkussen"))).toBe(false);
  });
  it("offers buurtfeest as event type", () => { expect(EVENT_TYPES.some((e) => e.id === "buurtfeest")).toBe(true); });
  it("offers kinderfeest as event type", () => { expect(EVENT_TYPES.some((e) => e.id === "kinderfeest")).toBe(true); });
  it("has no duplicate advice option", () => { expect(SERVICES_NEEDED.some((s) => s.id === "advies")).toBe(false); });
  it("starts budgets at Tot €250", () => { expect(BUDGETS[0]).toBe("Tot €250"); });
});
