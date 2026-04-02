const PLACEHOLDER = "https://placehold.co/600x600?text=No+Image";

function isPlaceholder(url: string): boolean {
  return url.includes("placehold.co");
}

export function sanitizeImageUrl(url: string): string {
  if (!url) return "";
  const cleaned = url.replace(/[\[\]"\\]/g, "").trim();
  if (!cleaned || !cleaned.startsWith("http")) return "";
  return cleaned;
}

export function getProductImages(
  images: string[],
  fallbackImage?: string,
): string[] {
  const real = images
    .map(sanitizeImageUrl)
    .filter((url) => url && !isPlaceholder(url));

  if (real.length > 0) return real;

  // Fall back to category image if it's a real URL
  if (fallbackImage) {
    const fallback = sanitizeImageUrl(fallbackImage);
    if (fallback && !isPlaceholder(fallback)) return [fallback];
  }

  return [PLACEHOLDER];
}
