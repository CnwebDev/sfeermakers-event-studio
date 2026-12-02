import { describe, expect, it } from "vitest";
import { activeOptions } from "@/content/request-options";

describe("beheerbare formulieropties", () => {
  it("verbergt uitgeschakelde opties en sorteert op volgorde", () => {
    const list = activeOptions([
      { id: "a", label: "A", order: 2 },
      { id: "b", label: "B", active: false },
      { id: "c", label: "C", order: 1 },
    ]);
    expect(list.map((o) => o.id)).toEqual(["c", "a"]);
  });
});
