export const IMAGE_BUCKET = "homepage-images";
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;
export const imageTypes = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as const;

export function imageUploadError(file: { type: string; size: number }) {
  if (!(file.type in imageTypes)) return "Kies een JPG-, PNG- of WebP-afbeelding.";
  if (file.size > IMAGE_MAX_BYTES) return "De afbeelding mag maximaal 5 MB zijn.";
  return "";
}
export function validImageReference(value: string) {
  return !value || /^https:\/\/[^\s]+$/.test(value) || /^storage:cards\/[0-9a-f-]{36}\.(jpg|png|webp)$/.test(value);
}