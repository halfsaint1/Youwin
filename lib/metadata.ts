import type { Metadata } from "next";
import { site } from "./site";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const images = [
    { url: "/og-image.jpg", width: 1200, height: 630, alt: site.name },
  ];
  return {
    openGraph: {
      title,
      description,
      url: path,
      images,
      type: "website",
      siteName: site.name,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
