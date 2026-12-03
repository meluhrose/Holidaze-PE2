export function optimiseImage(imageUrl: string, width: number = 600): string {
  try {
    const url = new URL(imageUrl);

    if (url.hostname === "images.unsplash.com") {
      url.searchParams.set("w", width.toString());
      url.searchParams.set("q", "75");
      url.searchParams.set("auto", "format");

      return url.toString();
    }

    return imageUrl;
  } catch {
    return imageUrl;
  }
}
