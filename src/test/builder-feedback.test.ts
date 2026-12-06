import { describe, expect, it } from "vitest";
import {
  BUILDER_FEEDBACK_MESSAGE_MAX,
  BUILDER_FEEDBACK_PAGES,
  prepareBuilderFeedback,
} from "@/lib/builder-feedback";

describe("feedback voor de bouwer", () => {
  it("vereist een bestaande pagina binnen de website", () => {
    expect(prepareBuilderFeedback({ pagePath: "", section: "", message: "" }, "beheerder")).toEqual({
      error: "Kies een pagina binnen de website.",
    });
    expect(prepareBuilderFeedback({ pagePath: "https://example.com", section: "", message: "" }, "beheerder")).toEqual({
      error: "Kies een pagina binnen de website.",
    });
    expect(BUILDER_FEEDBACK_PAGES.some((page) => page.path === "/contact")).toBe(true);
  });

  it("accepteert een pagina zonder onderdeel of feedbacktekst", () => {
    expect(prepareBuilderFeedback({ pagePath: "/", section: " ", message: " " }, "beheerder")).toEqual({
      data: {
        created_by: "beheerder",
        page_path: "/",
        page_label: "Homepage",
        section: "",
        message: "",
      },
    });
  });

  it("bewaart een gekozen pagina, een onderdeel en een korte toelichting", () => {
    expect(prepareBuilderFeedback({ pagePath: "/acts", section: " Filter ", message: " Graag bespreken. " }, "beheerder")).toEqual({
      data: {
        created_by: "beheerder",
        page_path: "/acts",
        page_label: "Sfeeracts",
        section: "Filter",
        message: "Graag bespreken.",
      },
    });
  });

  it("houdt de toelichting kort", () => {
    const result = prepareBuilderFeedback(
      { pagePath: "/", section: "", message: "x".repeat(BUILDER_FEEDBACK_MESSAGE_MAX + 1) },
      "beheerder",
    );
    expect(result).toEqual({ error: `De feedback mag maximaal ${BUILDER_FEEDBACK_MESSAGE_MAX} tekens bevatten.` });
  });
});
