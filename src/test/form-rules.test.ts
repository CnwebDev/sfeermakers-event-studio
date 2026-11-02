import { describe, it, expect } from "vitest";
import { emptyForm, validateStep } from "@/components/site/MultiStepForm";

describe("offerteformulier regels", () => {
  it("stap 1 vereist minimaal één evenementtype", () => {
    expect(validateStep(0, emptyForm()).events).toBeDefined();
    expect(validateStep(0, { ...emptyForm(), events: ["bruiloft"] })).toEqual({});
  });
  it("stap 2 mag overgeslagen worden", () => {
    expect(validateStep(1, emptyForm())).toEqual({});
  });
  it("stap 5 vereist naam en geldig e-mailadres, telefoon optioneel", () => {
    expect(Object.keys(validateStep(4, emptyForm())).sort()).toEqual(["email", "name"]);
    expect(validateStep(4, { ...emptyForm(), name: "An", email: "an@" }).email).toBeDefined();
    expect(validateStep(4, { ...emptyForm(), name: "An", email: "an@test.nl" })).toEqual({});
  });
});
