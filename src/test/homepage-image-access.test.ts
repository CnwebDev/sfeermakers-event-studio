import { describe, expect, it } from "vitest";
import { publicHomepageImagePaths } from "@/lib/homepage-image-access";

const image = "storage:cards/01234567-89ab-cdef-0123-456789abcdef.png";
describe("homepage image publication authorization", () => {
  it("only authorizes images attached to visible cards", () => {
    expect(publicHomepageImagePaths([
      { id: "visible", active: true, image_url: image },
      { id: "hidden", active: false, image_url: image },
    ])).toEqual([{ id: "visible", path: image.slice(8) }]);
  });
  it("rejects arbitrary storage paths and traversal", () => {
    expect(publicHomepageImagePaths([
      { id: "arbitrary", active: true, image_url: "storage:private/document.pdf" },
      { id: "traversal", active: true, image_url: "storage:cards/../private.png" },
      { id: "external", active: true, image_url: "https://example.com/photo.png" },
    ])).toEqual([]);
  });
});