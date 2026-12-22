type LoaderArgs = { src: string; width: number; quality?: number };

/** Maps next/image requests to Unsplash's resizing CDN (`src` is a bare photo URL). */
export default function unsplashLoader({ src, width, quality }: LoaderArgs) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 72));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  return url.toString();
}
