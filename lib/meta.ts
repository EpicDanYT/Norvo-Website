import type { Metadata } from "next";
import { site } from "@/content/site";

// Title, description, canonical link and share card for one page.
export function pageMeta(path: string, title: string, description: string): Metadata {
  const full = path === "/" ? title : `${title} | ${site.name}`;
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: "Voltion: websites for local businesses in Australia" }];
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, type: "website", locale: "en_AU", images },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.png"] },
  };
}
