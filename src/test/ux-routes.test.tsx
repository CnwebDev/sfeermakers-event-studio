import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render as rtlRender, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactElement } from "react";

const render = (ui: ReactElement) =>
  rtlRender(ui, {
    wrapper: ({ children }) => (
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { enabled: false } } })}>
        {children}
      </QueryClientProvider>
    ),
  });
import { acts, findAct, homepageActCategories, relatedActs } from "@/content/acts";
import { CATEGORIES } from "@/components/site/data";
import { MultiStepForm } from "@/components/site/MultiStepForm";

afterEach(cleanup);

describe("two existing request routes", () => {
  it("opens the wizard for the explicit event route", () => {
    render(<MultiStepForm preset={{ events: [], nonce: 1, request: "event" }} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
  });

  it("offers Verras me maar in the full event flow", () => {
    render(<MultiStepForm preset={{ events: [], nonce: 1, request: "event" }} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Bedrijfsfeest" }));
    fireEvent.click(screen.getByRole("button", { name: "Volgende stap" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Verras me maar" }));
    expect(screen.getByRole("checkbox", { name: "Verras me maar" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByLabelText("Specifieke act of categorie")).toHaveValue("surprise");
  });

  it("preselects the requested act and transfers entered values between modes", () => {
    render(
      <MultiStepForm
        preset={{ events: [], nonce: 1, request: "act", choice: "act:butler-piet-positief" }}
      />,
    );
    expect(screen.getByLabelText("Act of categorie *")).toHaveValue("act:butler-piet-positief");
    fireEvent.change(screen.getByLabelText("Naam *"), { target: { value: "Robin" } });
    fireEvent.change(screen.getByLabelText("Type evenement *"), {
      target: { value: "bedrijfsfeest" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Stel jouw entertainment samen" }));
    expect(screen.getByRole("checkbox", { name: "Bedrijfsfeest" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Alleen een act aanvragen" }));
    expect(screen.getByLabelText("Naam *")).toHaveValue("Robin");
    expect(screen.getByLabelText("Act of categorie *")).toHaveValue("act:butler-piet-positief");
  });
});

describe("approved homepage and act presentation", () => {
  it("presents business entertainment once and includes care institutions", () => {
    expect(homepageActCategories.filter((c) => c.slug === "bedrijfsentertainment")).toHaveLength(1);
    expect(homepageActCategories.some((c) => c.slug === "zorginstellingen")).toBe(true);
    expect(homepageActCategories.some((c) => c.slug === "steltenacts")).toBe(false);
    expect(new Set(homepageActCategories.map((c) => c.slug)).size).toBe(
      homepageActCategories.length,
    );
  });
  it("keeps eight entertainment occasion categories without partner photography on the homepage cards", () => {
    expect(CATEGORIES).toHaveLength(8);
    expect(CATEGORIES.every((category) => category.imageSource === undefined)).toBe(true);
    expect(CATEGORIES.find((c) => c.title === "Kinderclown")?.image).not.toBe(
      findAct("ballonnenclown")?.images[0]?.url,
    );
  });
  it("keeps the magician and foodtruck occasion images separate from partner acts", () => {
    for (const title of ["Goochelaar op een kinderfeest", "Foodtruck-events"]) {
      const category = CATEGORIES.find((c) => c.title === title);
      expect(category).toBeDefined();
      expect(category?.imageSource).toBeUndefined();
      expect(acts.some((a) => a.images.some((i) => i.url === category?.image))).toBe(false);
    }
  });
  it("shows at most three existing, distinct related acts without the current act", () => {
    for (const act of acts) {
      const related = relatedActs(act);
      expect(related.length).toBeLessThanOrEqual(3);
      expect(related.some((a) => a.slug === act.slug)).toBe(false);
      expect(related.every((a) => acts.includes(a))).toBe(true);
      expect(new Set(related.map((a) => a.slug)).size).toBe(related.length);
    }
    const butler = findAct("butler-piet-positief");
    if (!butler) throw new Error("Approved Butler missing");
    expect(relatedActs(butler).map((a) => a.slug)).toEqual([
      "ober-stuntel",
      "fotograaf-freek-flits",
      "gladde-gerrit",
    ]);
  });
});
