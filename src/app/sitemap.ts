import type { MetadataRoute } from "next";
import { directoryLinks } from "@/lib/navigation";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://medinfolab.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...directoryLinks.map(({ href }) => ({ url: new URL(href, siteUrl).href })),
  ];
}
