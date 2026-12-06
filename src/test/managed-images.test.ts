import { describe, expect, it } from "vitest";
import { imageUploadError, validImageReference } from "@/lib/managed-images";
describe("managed image constraints", () => {
  it("accepts JPG, PNG and WebP but not active SVG files", () => {
    for (const type of ["image/jpeg", "image/png", "image/webp"]) expect(imageUploadError({ type, size: 100 })).toBe("");
    expect(imageUploadError({ type: "image/svg+xml", size: 100 })).not.toBe("");
  });
  it("accepts up to 5 MB and rejects larger uploads", () => {
    expect(imageUploadError({ type: "image/png", size: 5242880 })).toBe("");
    expect(imageUploadError({ type: "image/png", size: 5242881 })).not.toBe("");
  });
  it("accepts secure URLs or managed uploads but rejects insecure paths", () => {
    expect(validImageReference("https://example.org/image.png")).toBe(true);
    expect(validImageReference("storage:cards/01234567-89ab-cdef-0123-456789abcdef.png")).toBe(true);
    expect(validImageReference("http://example.org/image.png")).toBe(false);
    expect(validImageReference("storage:cards/../private.png")).toBe(false);
  });
});