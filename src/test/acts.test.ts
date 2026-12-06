import { describe, expect, it } from "vitest";
import {
  acts,
  actCategories,
  isRequestChoice,
  requestChoiceLabel,
} from "@/content/acts";
import { actIdeas } from "@/content/act-ideas";
import { siteConfig } from "@/lib/site-config";
import { emptyRequest, validateRequest } from "@/lib/request";

describe("landelijke entertainmentregels", () => {
  it("heeft het hoofdkantoor in Zwolle en landelijk verzorgingsgebied", () => {
    expect(siteConfig.headquarters).toBe("Zwolle");
    expect(siteConfig.area).toBe("Nederland");
  });
  it("publiceert tien voorbeeldacts zonder steltenacts", () => {
    expect(acts).toHaveLength(10);
    expect(new Set(acts.map((a) => a.slug)).size).toBe(10);
    expect(acts.some((a) => a.slug.includes("stelten"))).toBe(false);
    expect(acts.map((a) => a.name)).toContain("Fotograaf Freek Flits");
    expect(acts.map((a) => a.name)).toContain("Allesverkoper Kees Kniep");
  });
  it("maakt zes categorieën zonder steltenacts of onbevestigde zorgartiesten", () => {
    expect(actCategories).toHaveLength(6);
    expect(actCategories.some((c) => c.slug === "steltenacts")).toBe(false);
    expect(actCategories.some((c) => c.slug === "zorginstellingen")).toBe(true);
    expect(acts.filter((a) => a.category === "zorginstellingen")).toEqual([]);
  });
  it("koppelt alleen de twee geverifieerde MP4's aan de juiste act", () => {
    const videos = acts.filter((a) => a.video);
    expect(videos.map((a) => a.slug).sort()).toEqual(["clochard", "fotograaf-freek-flits"]);
    expect(videos.find((a) => a.slug === "clochard")?.video?.source).toBe(
      "https://www.stephanwust.nl/wp-content/uploads/2023/06/Video-Clochard.mp4",
    );
    expect(videos.find((a) => a.slug === "fotograaf-freek-flits")?.video?.source).toBe(
      "https://www.stephanwust.nl/wp-content/uploads/2023/03/Video-Freek-Flits.mp4",
    );
  });
  it("valideert alleen bekende acts, categorieën en hulpkeuze", () => {
    expect(isRequestChoice("act:ballonnenclown")).toBe(true);
    expect(isRequestChoice("category:steltenacts")).toBe(false);
    expect(isRequestChoice("act:steltenlakei")).toBe(false);
    expect(isRequestChoice("help")).toBe(true);
    expect(isRequestChoice("surprise")).toBe(true);
    expect(requestChoiceLabel("surprise")).toBe("Verras me maar");
    expect(isRequestChoice("act:verzonnen-act")).toBe(false);
  });
  it("vraagt naam, geldig e-mailadres, evenement en act; telefoon blijft optioneel", () => {
    expect(Object.keys(validateRequest(emptyRequest())).sort()).toEqual([
      "choice",
      "email",
      "event",
      "name",
    ]);
    const valid = {
      ...emptyRequest("act:clochard"),
      name: "Test",
      email: "test@example.nl",
      event: "bedrijfsfeest",
    };
    expect(validateRequest(valid)).toEqual({});
    expect(validateRequest({ ...valid, email: "ongeldig" }).email).toBeDefined();
    expect(validateRequest({ ...valid, choice: "act:onbekend" }).choice).toBeDefined();
  });
  it("koppelt ieder inspiratie-idee aan een bestaande hoofdcategorie", () => {
    expect(actIdeas).toHaveLength(20);
    for (const idea of actIdeas) {
      expect(actCategories.some((category) => category.slug === idea.category)).toBe(true);
    }
  });
  it("heeft voor alle zes hoofdcategorieën minimaal één kaart", () => {
    for (const category of actCategories) {
      const cards = acts.filter((act) => act.category === category.slug).length +
        actIdeas.filter((idea) => idea.category === category.slug).length;
      expect(cards, category.slug).toBeGreaterThan(0);
    }
  });
});
